import { tool } from "@opencode-ai/plugin"
import { join, resolve } from "path"
import { homedir } from "os"
import OpenAI from "openai"
import { readFileSync, writeFileSync, existsSync, readdirSync, statSync } from "fs"

// --- Helpers ---
function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function isTransientError(error: any): boolean {
  const status = error?.status ?? error?.response?.status
  const code = error?.code
  const type = error?.type || error?.error?.type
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

// Minimal helper to normalize scalars to arrays
function asArray<T = any>(v: any): T[] {
  if (Array.isArray(v)) return v as T[]
  if (v === undefined || v === null || v === "") return []
  return [v as T]
}

async function createResearchJobWithRetry(
  openai: OpenAI,
  req: {
    model: string
    input: string
    background: boolean
    tools: any[]
    instructions?: string
    reasoning?: { summary?: "auto" | string }
    max_tool_calls?: number
  },
  maxAttempts = 3,
  baseDelayMs = 2000
) {
  let lastError: any
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const response = await openai.responses.create({
        model: req.model,
        input: req.input,
        background: req.background,
        tools: req.tools,
        instructions: req.instructions,
        reasoning: req.reasoning,
        max_tool_calls: req.max_tool_calls,
      } as any)
      return response
    } catch (error: any) {
      lastError = error
      const transient = isTransientError(error)
      if (!transient || attempt === maxAttempts) break
      const jitter = Math.floor(Math.random() * 250)
      const delay = baseDelayMs * Math.pow(2, attempt - 1) + jitter
      await sleep(delay)
    }
  }
  throw lastError
}

// --- Frontmatter helpers (gray-matter) ---
let matter: any
try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  matter = require("gray-matter")
} catch {
  throw new Error("gray-matter is required. Please install 'gray-matter'.")
}

type FrontParse = { data: Record<string, any>; content: string; hasFm: boolean; language: string | undefined }

function parseFrontmatter(text: string): FrontParse {
  const file = matter(text)
  return {
    data: file.data || {},
    content: file.content || "",
    hasFm: (file.data && Object.keys(file.data).length > 0) || matter.test(text),
    language: (file as any).language || "yaml",
  }
}

function mergeFrontmatter(existing: Record<string, any>, updates: Record<string, any>) {
  return { ...existing, ...updates }
}

function writeMarkdown(filePath: string, fm: Record<string, any>, content: string, language?: string) {
  const file = matter(content)
  const out = file.stringify(fm)
  writeFileSync(filePath, out)
}

function ensureResearchFields(base: Record<string, any>) {
  const now = new Date().toISOString()
  const merged = { ...base }
  if (!merged["research_created_at"]) merged["research_created_at"] = now
  merged["research_updated_at"] = now
  merged["research_model"] = merged["research_model"] || "o3-deep-research"
  if (!merged["research_doc_type"]) merged["research_doc_type"] = "deep_research"
  return merged
}

function loadOpenAIFromAuth(): OpenAI {
  const envKey = process.env.OPENAI_API_KEY
  if (envKey && envKey.trim()) {
    return new OpenAI({ apiKey: envKey.trim(), timeout: 3600 * 1000 })
  }

  const authPath = join(homedir(), ".local", "share", "opencode", "auth.json")
  try {
    if (!existsSync(authPath)) {
      throw new Error("auth file not found")
    }
    const raw = readFileSync(authPath, "utf-8")
    let auth: any
    try {
      auth = JSON.parse(raw)
    } catch (e: any) {
      throw new Error(`Failed to parse ${authPath}: ${e?.message || e}`)
    }
    const apiKey = auth?.openai?.key
    if (!apiKey) throw new Error(`OpenAI API key not found in ${authPath}`)
    return new OpenAI({ apiKey, timeout: 3600 * 1000 })
  } catch (err: any) {
    throw new Error(
      `OpenAI API key not found. Set OPENAI_API_KEY or ensure ${authPath} exists with valid JSON. ${err?.message || err}`
    )
  }
}

function resolveTicketPath(ticket?: string): string {
  if (ticket) return resolve(process.cwd(), ticket)
  const base = resolve(process.cwd(), "thoughts", "research")
  if (!existsSync(base)) throw new Error(`No research directory found at ${base}`)
  const files = readdirSync(base)
    .filter((f) => f.endsWith(".md"))
    .map((f) => ({ f, full: join(base, f), mtime: statSync(join(base, f)).mtimeMs }))
    .filter((meta) => {
      try {
        const raw = readFileSync(meta.full, "utf-8")
        const parsed = parseFrontmatter(raw)
        const fm = parsed.data || {}
        return (
          fm["research_doc_type"] === "deep_research" ||
          !!fm["research_job_id"] ||
          !!fm["research_model"] ||
          fm["web_search"] !== undefined ||
          fm["code_interpreter"] !== undefined
        )
      } catch {
        return false
      }
    })
    .sort((a, b) => b.mtime - a.mtime)
  if (files.length === 0) throw new Error(`No deep research tickets found in ${base}`)
  return files[0].full
}

function buildToolsFromFrontmatter(fm: Record<string, any>) {
  const tools: any[] = []
  const enableWeb = fm["web_search"] !== false
  const enableCi = fm["code_interpreter"] !== false
  const vectorStoreIds = asArray<string>(fm["vector_store_ids"]).concat(asArray<string>(fm["file_ids"]))
  const mcpLabels = asArray<string>(fm["mcp_server_labels"]) // align by index with urls
  const mcpUrls = asArray<string>(fm["mcp_server_urls"]) // align by index with labels
  const mcpApproval = (fm["mcp_require_approval"] as "never" | "auto" | "always") || "never"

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

function buildInstructionsFromFrontmatter(fm: Record<string, any>): string | undefined {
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

async function startResearch(openai: OpenAI, queryFile: string) {
  if (!existsSync(queryFile)) throw new Error(`Query file not found: ${queryFile}`)
  const raw = readFileSync(queryFile, "utf-8")
  const parsed = parseFrontmatter(raw)
  const bodyForModel = parsed.content.trim() ? parsed.content : raw

  const fm0 = ensureResearchFields(parsed.data)
  const model = fm0["research_model"] || "o3-deep-research"
  const tools = buildToolsFromFrontmatter(fm0)
  const instructions = buildInstructionsFromFrontmatter(fm0)
  const reasoningSummary = (fm0["reasoning_summary"] || "") === "auto" ? { summary: "auto" as const } : undefined
    const maxToolCalls = typeof fm0["max_tool_calls"] === "number" ? (fm0["max_tool_calls"] as number) : undefined 


  const response = await createResearchJobWithRetry(
    openai,
    {
      model,
      input: bodyForModel,
      background: true,
      tools,
      instructions,
      reasoning: reasoningSummary,
      max_tool_calls: maxToolCalls,
    },
  )

  let fm = ensureResearchFields(fm0)
  fm = mergeFrontmatter(fm, {
    research_job_id: response.id,
    research_status: String(response.status),
    research_created_at: fm["research_created_at"] || new Date().toISOString(),
    research_updated_at: new Date().toISOString(),
    research_model: model,
  })

  writeMarkdown(queryFile, fm, parsed.content, parsed.language)
  return { id: response.id, status: String(response.status), file: queryFile }
}

async function retrieveResults(openai: OpenAI, markdownFile: string) {
  if (!existsSync(markdownFile)) throw new Error(`Markdown file not found: ${markdownFile}`)
  const raw = readFileSync(markdownFile, "utf-8")
  const parsed = parseFrontmatter(raw)
  const fm0 = ensureResearchFields(parsed.data)
  const jobId = fm0["research_job_id"]
  if (!jobId) throw new Error(`No research_job_id in frontmatter. Run action=start first.`)

  const response = await openai.responses.retrieve(jobId)

  if (response.status === "completed") {
    const outputText = (response as any).output_text || ""

    const citations: any[] = []
    const rAny: any = response as any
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

    // Remove any previous Deep Research results section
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
      citations.forEach((citation, idx) => {
        section += `${idx + 1}. [${citation.title || citation.url}](${citation.url})\n`
      })
    }

    const newBody = baseContent + section

    const updatedFm = mergeFrontmatter(fm0, {
      research_status: "completed",
      research_completed_at: new Date().toISOString(),
      research_updated_at: new Date().toISOString(),
    })

    writeMarkdown(markdownFile, updatedFm, newBody, parsed.language)
    return { status: "completed", file: markdownFile }
  } else if (response.status === "in_progress" || response.status === "queued") {
    const updatedFm = mergeFrontmatter(fm0, {
      research_status: String(response.status),
      research_updated_at: new Date().toISOString(),
    })
    writeMarkdown(markdownFile, updatedFm, parsed.content, parsed.language)
    return { status: String(response.status), file: markdownFile }
  } else if (response.status === "failed") {
    const failureMessage =
      (response as any)?.error?.message ||
      (response as any)?.last_error?.message ||
      (response as any)?.incomplete_details?.reason ||
      "Unknown failure"

    const shouldRetry = fm0["auto_retry"] === true

    if (!shouldRetry) {
      const updatedFm = mergeFrontmatter(fm0, {
        research_status: "failed",
        research_last_error: failureMessage,
        research_updated_at: new Date().toISOString(),
        research_failed_at: new Date().toISOString(),
      })
      writeMarkdown(markdownFile, updatedFm, parsed.content, parsed.language)
      return { status: "failed", file: markdownFile }
    }

    const input = parsed.content || raw
    const model = fm0["research_model"] || "o3-deep-research"
    const tools = buildToolsFromFrontmatter(fm0)
    const instructions = buildInstructionsFromFrontmatter(fm0)
    const reasoningSummary = (fm0["reasoning_summary"] || "") === "auto" ? { summary: "auto" as const } : undefined
  const maxToolCalls = typeof fm0["max_tool_calls"] === "number" ? (fm0["max_tool_calls"] as number) : undefined 

    const retryResponse = await createResearchJobWithRetry(openai, {
      model,
      input,
      background: true,
      tools,
      instructions,
      reasoning: reasoningSummary,
      max_tool_calls: maxToolCalls,
    })

    const retryCount = (typeof fm0["research_retry_count"] === "number" ? fm0["research_retry_count"] : 0) + 1

    const updatedFm = mergeFrontmatter(fm0, {
      research_job_id: retryResponse.id,
      research_status: String(retryResponse.status),
      research_updated_at: new Date().toISOString(),
      research_retry_count: retryCount,
      research_last_error: failureMessage,
    })
    writeMarkdown(markdownFile, updatedFm, parsed.content, parsed.language)
    return { status: "retried", id: retryResponse.id, file: markdownFile }
  } else {
    const updatedFm = mergeFrontmatter(fm0, {
      research_status: String(response.status),
      research_updated_at: new Date().toISOString(),
    })
    writeMarkdown(markdownFile, updatedFm, parsed.content, parsed.language)
    return { status: String(response.status), file: markdownFile }
  }
}

async function showStatus(openai: OpenAI, markdownFile: string) {
  if (!existsSync(markdownFile)) throw new Error(`Markdown file not found: ${markdownFile}`)
  const raw = readFileSync(markdownFile, "utf-8")
  const parsed = parseFrontmatter(raw)
  const fm = parsed.data
  const jobId = fm["research_job_id"]
  if (!jobId) throw new Error(`No research_job_id in frontmatter. Run action=start first.`)
  const response = await openai.responses.retrieve(jobId)
  return { id: jobId, status: String(response.status), file: markdownFile }
}

export default tool({
  description: "Run OpenAI Deep Research using a research ticket in thoughts/research",
  args: {
    action: tool.schema.enum(["start", "retrieve", "status"]).default("start").describe("Operation to perform"),
    ticket: tool.schema.string().optional().describe("Path to the research ticket markdown. If omitted, uses the latest in thoughts/research"),
  },
  async execute(args) {
    const file = resolveTicketPath(args.ticket)
    const openai = loadOpenAIFromAuth()

    if (args.action === "start") {
      const r = await startResearch(openai, file)
      return `Started deep research: ${r.id} (status=${r.status})\nFile: ${r.file}`
    }
    if (args.action === "retrieve") {
      const r: any = await retrieveResults(openai, file)
      if (r.status === "completed") return `Research completed. Results written to ${r.file}`
      if (r.status === "retried") return `Previous job failed. Resubmitted with new id ${r.id}. Updated ${r.file}`
      return `Status: ${r.status}. Updated ${r.file}`
    }
    if (args.action === "status") {
      const r = await showStatus(openai, file)
      return `Job ${r.id} status: ${r.status} (file: ${r.file})`
    }
    return `Unknown action: ${args.action}`
  },
})
