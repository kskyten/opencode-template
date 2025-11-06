// Batch Deep Research runner: starts pending tickets and retrieves results
// Scans thoughts/research/*.md from the project root (supports bun run --cwd .opencode)

import { join, resolve } from "node:path"
import { homedir } from "node:os"
import { existsSync, readdirSync, statSync, readFileSync, writeFileSync } from "node:fs"
import matter from "gray-matter"
import OpenAI from "openai"

function tslog(...args: any[]) {
  console.log(new Date().toISOString(), "-", ...args)
}
function tswarn(...args: any[]) {
  console.warn(new Date().toISOString(), "-", ...args)
}
function tserr(...args: any[]) {
  console.error(new Date().toISOString(), "-", ...args)
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function isTransientError(error: any) {
  const status = (error && error.status) || (error && error.response && error.response.status)
  const code = error && error.code
  const type = (error && (error.type || (error.error && error.error.type))) || undefined
  return (
    status === 429 ||
    status === 408 ||
    status === 500 ||
    status === 502 ||
    status === 503 ||
    status === 504 ||
    code === "ENOTFOUND" ||
    code === "ECONNREFUSED" ||
    code === "ETIMEDOUT" ||
    code === "ECONNRESET" ||
    code === "EAI_AGAIN" ||
    type === "rate_limit_exceeded"
  )
}

async function createResearchJobWithRetry(
  openai: OpenAI,
  req: {
    model: string
    input: string
    background?: boolean
    tools?: any[]
    instructions?: string
    reasoning?: any
    max_tool_calls?: number
  },
  maxAttempts = 3,
  baseDelayMs = 2000
) {
  let lastError: any
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      tslog(`[create] attempt ${attempt}/${maxAttempts} model=${req.model} bg=${req.background ? "1" : "0"} tools=${(req.tools || []).map((t: any) => t.type).join(",")}`)
      const response: any = await openai.responses.create({
        model: req.model,
        input: req.input,
        background: req.background,
        tools: req.tools,
        instructions: req.instructions,
        reasoning: req.reasoning,
        max_tool_calls: req.max_tool_calls,
      } as any)
      tslog(`[create] success id=${response.id} status=${response.status}`)
      return response
    } catch (error) {
      lastError = error
      const transient = isTransientError(error)
      const msg = (error && (error.message || (error.error && error.error.message))) || String(error)
      if (!transient || attempt === maxAttempts) {
        tserr(`[create] failed attempt ${attempt}/${maxAttempts} transient=${transient} msg=${msg}`)
        break
      }
      const jitter = Math.floor(Math.random() * 250)
      const delay = baseDelayMs * Math.pow(2, attempt - 1) + jitter
      tswarn(`[create] retrying in ${delay}ms (attempt ${attempt}/${maxAttempts}) due to: ${msg}`)
      await sleep(delay)
    }
  }
  throw lastError
}

function asArray<T>(v: T | T[] | undefined | null | ""): T[] {
  if (Array.isArray(v)) return v
  if (v === undefined || v === null || v === "") return []
  return [v]
}

function parseFrontmatter(text: string) {
  const file = matter(text)
  return {
    data: (file.data as Record<string, any>) || {},
    content: file.content || "",
    hasFm: (file.data && Object.keys(file.data as any).length > 0) || (matter as any).test(text),
    language: (file as any).language || "yaml",
  }
}

function mergeFrontmatter(existing: Record<string, any>, updates: Record<string, any>) {
  return { ...existing, ...updates }
}

function writeMarkdown(filePath: string, fm: Record<string, any>, content: string) {
  const file = matter(content)
  const out = (file as any).stringify(fm)
  writeFileSync(filePath, out)
}

function ensureResearchFields(base: Record<string, any>) {
  const now = new Date().toISOString()
  const merged: Record<string, any> = { ...base }
  if (!merged["research_created_at"]) merged["research_created_at"] = now
  merged["research_updated_at"] = now
  merged["research_model"] = merged["research_model"] || "o3-deep-research"
  if (!merged["research_doc_type"]) merged["research_doc_type"] = "deep_research"
  return merged
}

function buildToolsFromFrontmatter(fm: Record<string, any>) {
  const tools: any[] = []
  const enableWeb = fm["web_search"] !== false
  const enableCi = fm["code_interpreter"] !== false
  const vectorStoreIds = asArray<string>(fm["vector_store_ids"]).concat(asArray<string>(fm["file_ids"]))
  const mcpLabels = asArray<string>(fm["mcp_server_labels"]) // align by index with urls
  const mcpUrls = asArray<string>(fm["mcp_server_urls"]) // align by index with labels
  const mcpApproval = fm["mcp_require_approval"] || "never"

  if (enableWeb) tools.push({ type: "web_search_preview" })
  if (vectorStoreIds.length > 0) tools.push({ type: "file_search", vector_store_ids: vectorStoreIds })
  if (enableCi) tools.push({ type: "code_interpreter", container: { type: "auto" } })
  for (let i = 0; i < Math.min(mcpLabels.length, mcpUrls.length); i++) {
    const server_label = mcpLabels[i]
    const server_url = mcpUrls[i]
    if (server_label && server_url) {
      tools.push({ type: "mcp", server_label, server_url, require_approval: mcpApproval })
    }
  }
  return tools
}

function buildInstructionsFromFrontmatter(fm: Record<string, any>) {
  const parts: string[] = []
  const allowed = asArray<string>(fm["allowed_domains"]).join(", ")
  const disallowed = asArray<string>(fm["disallowed_domains"]).join(", ")
  const citationStyle = fm["citation_style"]
  const outputFormat = fm["output_format"]
  const freshness = fm["freshness"] || fm["freshness_window"]
  const timebox = fm["timebox_minutes"]
  const iterationLimit = fm["iteration_limit"]

  if (allowed) parts.push(`Prioritize sources from: ${allowed}.`)
  if (disallowed) parts.push(`Avoid sources from: ${disallowed}.`)
  if (freshness) parts.push(`Prefer content freshness: ${freshness}.`)
  if (citationStyle) parts.push(`Use citation style: ${citationStyle}.`)
  if (outputFormat) parts.push(`Return output format: ${outputFormat}.`)
  if (timebox) parts.push(`Stay within ~${timebox} minutes of research depth.`)
  if (iterationLimit) parts.push(`Be concise and limit exploration iterations to ${iterationLimit}.`)

  const extra = fm["extra_instructions"]
  if (extra) parts.push(extra)

  if (parts.length === 0) return undefined
  return parts.join("\n")
}

function loadOpenAIFromAuth() {
  const envKey = process.env.OPENAI_API_KEY
  if (envKey && envKey.trim()) {
    return new OpenAI({ apiKey: envKey.trim(), timeout: 3600 * 1000 })
  }
  const authPath = join(homedir(), ".local", "share", "opencode", "auth.json")
  if (!existsSync(authPath)) {
    throw new Error(
      `OpenAI API key not found. Set OPENAI_API_KEY or ensure ${authPath} exists with valid JSON.`
    )
  }
  let auth: any
  try {
    const raw = readFileSync(authPath, "utf-8")
    auth = JSON.parse(raw)
  } catch (e: any) {
    throw new Error(`Failed to parse ${authPath}: ${e && e.message ? e.message : e}`)
  }
  const apiKey = auth && auth.openai && auth.openai.key
  if (!apiKey) throw new Error(`OpenAI API key not found in ${authPath}`)
  return new OpenAI({ apiKey, timeout: 3600 * 1000 })
}

async function startResearch(openai: OpenAI, filePath: string) {
  const raw = readFileSync(filePath, "utf-8")
  const parsed = parseFrontmatter(raw)
  const bodyForModel = parsed.content.trim() ? parsed.content : raw

  const fm0 = ensureResearchFields(parsed.data)
  const model = fm0["research_model"] || "o3-deep-research"
  const tools = buildToolsFromFrontmatter(fm0)
  const instructions = buildInstructionsFromFrontmatter(fm0)
  const reasoningSummary = (fm0["reasoning_summary"] || "") === "auto" ? { summary: "auto" } : undefined
  const maxToolCalls = typeof fm0["max_tool_calls"] === "number" ? fm0["max_tool_calls"] : undefined

  tslog(`[start] file=${filePath} model=${model} tools=${tools.map((t: any) => t.type).join(",") || "none"} instructions=${instructions ? "yes" : "no"} max_tool_calls=${typeof maxToolCalls === "number" ? maxToolCalls : "default"}`)
  const response: any = await createResearchJobWithRetry(openai, {
    model,
    input: bodyForModel,
    background: true,
    tools,
    instructions,
    reasoning: reasoningSummary,
    max_tool_calls: maxToolCalls,
  })

  let fm = ensureResearchFields(fm0)
  fm = mergeFrontmatter(fm, {
    research_job_id: response.id,
    research_status: String(response.status),
    research_created_at: fm["research_created_at"] || new Date().toISOString(),
    research_updated_at: new Date().toISOString(),
    research_model: model,
  })

  writeMarkdown(filePath, fm, parsed.content)
  return { id: response.id as string, status: String(response.status), file: filePath }
}

async function retrieveResults(openai: OpenAI, filePath: string) {
  const raw = readFileSync(filePath, "utf-8")
  const parsed = parseFrontmatter(raw)
  const fm0 = ensureResearchFields(parsed.data)
  const jobId = fm0["research_job_id"]
  if (!jobId) throw new Error(`No research_job_id in frontmatter for ${filePath}`)

  tslog(`[retrieve] file=${filePath} job=${jobId}`)
  const response: any = await (openai as any).responses.retrieve(jobId)
  tslog(`[retrieve] status=${response.status} file=${filePath}`)

  if (response.status === "completed") {
    const outputText = (response as any).output_text || ""

    const citations: any[] = []
    const rAny: any = response
    if (rAny.output && Array.isArray(rAny.output)) {
      rAny.output.forEach((item: any) => {
        if (item.type === "message" && item.content) {
          item.content.forEach((content: any) => {
            if (content.annotations && content.annotations.length > 0) {
              citations.push(...content.annotations)
            }
          })
        }
      })
    }

    tslog(`[retrieve] completed; output_length=${outputText.length} citations=${citations.length} file=${filePath}`)

    let baseContent = parsed.content
    const headerMarker = "\n## Deep Research Results"
    const headerIdx = baseContent.indexOf(headerMarker)
    if (headerIdx !== -1) {
      const dashIdx = baseContent.lastIndexOf("\n---\n", headerIdx)
      const startIdx = dashIdx !== -1 ? dashIdx : headerIdx
      baseContent = baseContent.slice(0, startIdx).replace(/\n+$/, "")
    }

    let section = `\n\n---\n\n## Deep Research Results (job: ${jobId})\n\n` + outputText
    if (citations.length > 0) {
      section += `\n\n---\n\n## Sources\n\n`
      citations.forEach((citation: any, idx: number) => {
        section += `${idx + 1}. [${citation.title || citation.url}](${citation.url})\n`
      })
    }

    const newBody = baseContent + section

    const updatedFm = mergeFrontmatter(fm0, {
      research_status: "completed",
      research_completed_at: new Date().toISOString(),
      research_updated_at: new Date().toISOString(),
    })

    writeMarkdown(filePath, updatedFm, newBody)
    return { status: "completed" as const, file: filePath }
  } else if (response.status === "in_progress" || response.status === "queued") {
    const updatedFm = mergeFrontmatter(fm0, {
      research_status: String(response.status),
      research_updated_at: new Date().toISOString(),
    })
    writeMarkdown(filePath, updatedFm, parsed.content)
    return { status: String(response.status), file: filePath }
  } else if (response.status === "failed") {
    const failureMessage =
      (response && response.error && response.error.message) ||
      (response && response.last_error && response.last_error.message) ||
      (response && response.incomplete_details && response.incomplete_details.reason) ||
      "Unknown failure"

    const shouldRetry = fm0["auto_retry"] === true

    tswarn(`[retrieve] failed job=${jobId} file=${filePath} will_retry=${shouldRetry} msg=${failureMessage}`)

    if (!shouldRetry) {
      const updatedFm = mergeFrontmatter(fm0, {
        research_status: "failed",
        research_last_error: failureMessage,
        research_updated_at: new Date().toISOString(),
        research_failed_at: new Date().toISOString(),
      })
      writeMarkdown(filePath, updatedFm, parsed.content)
      return { status: "failed" as const, file: filePath }
    }

    const input = parsed.content || raw
    const model = fm0["research_model"] || "o3-deep-research"
    const tools = buildToolsFromFrontmatter(fm0)
    const instructions = buildInstructionsFromFrontmatter(fm0)
    const reasoningSummary = (fm0["reasoning_summary"] || "") === "auto" ? { summary: "auto" } : undefined
    const maxToolCalls = typeof fm0["max_tool_calls"] === "number" ? fm0["max_tool_calls"] : undefined

    const retryResponse: any = await createResearchJobWithRetry(openai, {
      model,
      input,
      background: true,
      tools,
      instructions,
      reasoning: reasoningSummary,
      max_tool_calls: maxToolCalls,
    })

    const retryCount = (typeof fm0["research_retry_count"] === "number" ? fm0["research_retry_count"] : 0) + 1

    tslog(`[retry] file=${filePath} old_job=${jobId} new_job=${retryResponse.id} retry_count=${retryCount} status=${retryResponse.status}`)

    const updatedFm = mergeFrontmatter(fm0, {
      research_job_id: retryResponse.id,
      research_status: String(retryResponse.status),
      research_updated_at: new Date().toISOString(),
      research_retry_count: retryCount,
      research_last_error: failureMessage,
    })
    writeMarkdown(filePath, updatedFm, parsed.content)
    return { status: "retried", id: retryResponse.id as string, file: filePath }
  } else {
    const updatedFm = mergeFrontmatter(fm0, {
      research_status: String(response.status),
      research_updated_at: new Date().toISOString(),
    })
    writeMarkdown(filePath, updatedFm, parsed.content)
    return { status: String(response.status), file: filePath }
  }
}

function findResearchFiles(baseDir: string) {
  if (!existsSync(baseDir)) return [] as string[]
  return readdirSync(baseDir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => ({ f, mtime: statSync(join(baseDir, f)).mtimeMs }))
    .sort((a, b) => a.mtime - b.mtime)
    .map((x) => join(baseDir, x.f))
}

function findProjectRoot(startDir: string) {
  let dir = resolve(startDir)
  for (let i = 0; i < 10; i++) {
    if (existsSync(join(dir, "thoughts"))) return dir
    if (existsSync(join(dir, "copier.yml"))) return dir
    if (existsSync(join(dir, ".git"))) return dir
    const parent = resolve(dir, "..")
    if (parent === dir) break
    dir = parent
  }
  return startDir
}

async function main() {
  // Check for specific file argument (e.g., bun run deep-research-batch.ts path/to/file.md)
  const targetFile = process.argv[2]
  
  const envRoot = process.env.PROJECT_ROOT && process.env.PROJECT_ROOT.trim()
  const root = envRoot ? resolve(envRoot) : findProjectRoot(process.cwd())
  
  let files: string[]
  
  if (targetFile) {
    // Process specific file
    const resolvedFile = resolve(root, targetFile)
    if (!existsSync(resolvedFile)) {
      throw new Error(`File not found: ${resolvedFile}`)
    }
    if (!resolvedFile.endsWith(".md")) {
      throw new Error(`File must be a .md file: ${resolvedFile}`)
    }
    files = [resolvedFile]
    tslog(`[init] root=${root}`)
    tslog(`[init] target_file=${resolvedFile}`)
  } else {
    // Process all files in research directory
    const researchDir = resolve(root, "thoughts", "research")
    tslog(`[init] root=${root}`)
    tslog(`[init] research_dir=${researchDir}`)
    files = findResearchFiles(researchDir)
    tslog(`[discovery] found ${files.length} .md file(s)`)
    if (files.length === 0) {
      console.log(`No research tickets found in ${researchDir}`)
      return
    }
  }

  const openai = loadOpenAIFromAuth()

  const toStart: string[] = []
  const toRetrieve: string[] = []

  for (const file of files) {
    try {
      const raw = readFileSync(file, "utf-8")
      const parsed = parseFrontmatter(raw)
      const fm = parsed.data || {}

      const isDeep =
        fm["research_doc_type"] === "deep_research" ||
        !!fm["research_job_id"] ||
        !!fm["research_model"] ||
        fm["web_search"] !== undefined ||
        fm["code_interpreter"] !== undefined
      if (!isDeep) continue

      if (!fm["research_job_id"]) {
        toStart.push(file)
      } else {
        if (fm["research_status"] !== "completed") {
          toRetrieve.push(file)
        }
      }
    } catch (e: any) {
      tswarn(`Skipping ${file}: ${e && e.message ? e.message : e}`)
    }
  }

  tslog(`[queue] to_start=${toStart.length} to_retrieve=${toRetrieve.length} skipped=${Math.max(0, files.length - (toStart.length + toRetrieve.length))}`)

  tslog(`[start] launching ${toStart.length} job(s)`)
  for (const file of toStart) {
    try {
      const r = await startResearch(openai, file)
      console.log(`Started: ${r.id} (status=${r.status}) file=${file}`)
    } catch (e: any) {
      console.error(`Failed to start research for ${file}:`, e && e.message ? e.message : e)
    }
  }

  tslog(`[retrieve] checking ${toRetrieve.length} job(s)`)
  for (const file of toRetrieve) {
    try {
      const r = await retrieveResults(openai, file)
      if (r.status === "completed") console.log(`Completed: ${file}`)
      else if (r.status === "retried") console.log(`Retried with new id for ${file}`)
      else console.log(`Status: ${r.status} file=${file}`)
    } catch (e: any) {
      console.error(`Failed to retrieve for ${file}:`, e && e.message ? e.message : e)
    }
  }
}

main().catch((e: any) => {
  console.error(e && e.message ? e.message : e)
  process.exit(1)
})
