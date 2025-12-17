# OpenCode Template System

A [Copier](https://copier.readthedocs.io/) template for setting up structured AI-assisted software development workflows with [OpenCode](https://github.com/sst/opencode).

## Overview

This template system provides an opinionated structure for AI-assisted development that integrates:

- **Agentic Workflow System** - Structured commands and agents for systematic development
- **Thoughts Directory** - Organized knowledge management for tickets, research, plans, and reviews
- **Architecture Documentation** - Automated and interactive architecture documentation tools
- **Deep Research Integration** - OpenAI Deep Research prompt generation

The goal is to transform ad-hoc LLM interactions into a systematic, reproducible workflow that maintains context and decisions over time.

## Key Features

### Agentic Development Workflow

A phased approach to development:

1. **`/ticket`** - Define requirements and scope
2. **`/research`** - Analyze codebase and gather context
3. **`/research-ticket`** - Generate Deep Research prompts
4. **`/plan`** - Create detailed implementation plan
5. **`/execute`** - Implement changes systematically
6. **`/commit`** - Commit with context-aware messages
7. **`/review`** - Verify implementation quality

### Architecture Documentation

Tools for documenting system architecture:

- **`/init-arch`** - Interactive initialization of architecture docs for new projects
- **`/doc-arch`** - Automated architecture analysis and documentation for existing codebases

### Structured Knowledge Management

The `thoughts/` directory provides organized storage for:

- **tickets/** - Feature requests and bug reports with YAML frontmatter
- **research/** - Codebase analysis and technical investigation
- **plans/** - Implementation plans and architecture decisions
- **reviews/** - Code review results and quality assessments
- **architecture/** - System design documentation
- **archive/** - Historical records

### Specialized AI Agents

Pre-configured agents optimized for specific tasks:

- **codebase-locator** - Find relevant files and components
- **codebase-analyzer** - Deep dive into implementation details
- **codebase-pattern-finder** - Discover similar code patterns
- **thoughts-locator** - Search documentation and decisions
- **thoughts-analyzer** - Analyze project knowledge base

### OpenAI Deep Research Integration

Tools for running OpenAI's Deep Research API using markdown tickets with frontmatter configuration:

- **`deep-research-runner.ts`** (Tool) - Start/retrieve/check OpenAI Deep Research jobs
  - Uses frontmatter to configure: `web_search`, `code_interpreter`, `vector_store_ids`, `mcp_server_labels`, etc.
  - Automatically updates frontmatter with job status
  - Appends results to markdown files with citations

- **`deep-research-batch.ts`** (Script) - Batch process all research tickets
  - Scans `thoughts/research/` for tickets with `research_doc_type: deep_research`
  - Starts new research jobs for tickets without `research_job_id`
  - Retrieves results for in-progress jobs
  - Supports auto-retry on failure

### Frontmatter Schemas

Structured YAML frontmatter for machine-readable documentation:

**Ticket Schema** (`thoughts/tickets/*.md`):
```yaml
type: feature|bug|debt
priority: high|medium|low
status: open|created|researched|planned|in-progress|complete
created: 2025-01-15T10:30:00Z
created_by: string
tags: [list, of, tags]
keywords: [searchable, terms]
patterns: [implementation, patterns]
```

**Research Schema** (`thoughts/research/*.md`):
```yaml
date: 2025-10-15T14:26:25+03:00
git_commit: string
branch: string
repository: string
topic: string
tags: [research, codebase]
last_updated: 2025-10-15T14:26:25+03:00
```

**Deep Research Schema** (for OpenAI Deep Research):
```yaml
research_doc_type: deep_research
research_model: o3-deep-research
research_job_id: string  # Auto-populated
research_status: queued|in_progress|completed|failed
research_created_at: ISO-8601
research_updated_at: ISO-8601
web_search: true|false  # Enable web search tool
code_interpreter: true|false  # Enable code interpreter
vector_store_ids: [list]  # File search vector stores
mcp_server_labels: [list]  # MCP server names
mcp_server_urls: [list]  # MCP server URLs
allowed_domains: [list]  # Prioritize these domains
disallowed_domains: [list]  # Avoid these domains
citation_style: string
output_format: string
freshness_window: string
timebox_minutes: number
iteration_limit: number
auto_retry: boolean  # Retry failed jobs automatically
```

### Additional Plugins

- **Environment Protection** - Plugin to prevent `.env` file access

## Quick Start

### Using the Template

Generate a new project structure:

```bash
copier copy gh:kskyten/opencode-template my-project
cd my-project
```

For existing projects:

```bash
cd my-existing-project
copier copy gh:kskyten/opencode-template .
```

### First Workflow

1. Create a ticket describing what you want to build:
   ```
   /ticket Add user authentication with JWT tokens
   ```

2. Research the codebase and requirements:
   ```
   /research thoughts/tickets/auth_feature.md
   ```

3. Generate an implementation plan:
   ```
   /plan thoughts/tickets/auth_feature.md
   ```

4. Execute the plan:
   ```
   /execute thoughts/plans/auth_implementation.md
   ```

5. Review and commit:
   ```
   /commit
   /review
   ```

### Architecture Documentation Workflow

For new projects:
```
/init-arch
```

For existing codebases:
```
/doc-arch
```

Both commands generate structured documentation in `thoughts/architecture/`.

## Project Structure

```
project/
├── .opencode/              # OpenCode extensions
│   ├── agent/             # Specialized AI agents (5 agents)
│   ├── command/           # Workflow commands (9 commands)
│   ├── plugin/            # OpenCode plugins
│   ├── tool/              # Custom tools
│   └── scripts/           # Automation scripts
├── thoughts/              # Knowledge management
│   ├── tickets/           # Feature/bug tickets
│   ├── research/          # Technical research
│   ├── plans/             # Implementation plans
│   ├── reviews/           # Code reviews
│   ├── architecture/      # Design docs
│   └── archive/           # Historical records
└── copier.yml            # Template configuration
```

## Requirements

- [Bun](https://bun.sh) or Node.js runtime
- [OpenCode](https://github.com/sst/opencode) CLI
- [Copier](https://copier.readthedocs.io/) template engine
- Git

## Available Commands

**Core Workflow:**
- `/ticket` - Create feature/bug tickets with structured frontmatter
- `/research` - Research codebase for implementation context
- `/plan` - Create implementation plans from research
- `/execute` - Execute implementation plans
- `/commit` - Context-aware git commits
- `/review` - Review implementation quality

**Architecture Documentation:**
- `/init-arch` - Interactive initialization for new projects
- `/doc-arch` - Automated analysis for existing codebases

**Deep Research:**
- `/research-ticket` - Generate OpenAI Deep Research prompts from tickets

## Available Agents

- `codebase-locator` - Find files and components
- `codebase-analyzer` - Analyze implementation details
- `codebase-pattern-finder` - Discover code patterns
- `thoughts-locator` - Search documentation
- `thoughts-analyzer` - Analyze project knowledge

## Acknowledgments

This template system is built upon and adapted from [**Agentic**](https://github.com/Cluster444/agentic) by Chris Covington, an MIT-licensed modular AI agents and commands system for OpenCode.

The Agentic system provides the foundational workflow architecture, agent definitions, and command structure that power this template. We've extended it with additional tools, templates, and integrations while maintaining compatibility with the core system.

### Key Components Adapted from Agentic

- **Core workflow commands** - `/ticket`, `/research`, `/plan`, `/execute`, `/commit`, `/review`
- **Specialized agents** - codebase-locator, codebase-analyzer, codebase-pattern-finder, thoughts-locator, thoughts-analyzer
- **Thoughts directory structure** - Organized knowledge management (tickets, research, plans, reviews, architecture, archive)
- **Frontmatter patterns** - YAML metadata schemas for structured documentation

Thank you to Chris Covington and the Agentic project contributors for creating this excellent foundation for systematic AI-assisted development.

## Contributing

Contributions are welcome! This is an evolving system designed to improve AI-assisted development workflows.

Areas for contribution:
- Additional workflow commands
- New specialized agents
- Documentation templates
- Tool integrations
- Language-specific templates

## Related Projects

- [OpenCode](https://github.com/sst/opencode) - The AI coding assistant this template extends
- [Agentic](https://github.com/Cluster444/agentic) - The workflow system this template is based on
- [Copier](https://copier.readthedocs.io/) - The template engine used for project generation
- [Good Docs Project](https://thegooddocsproject.dev/) - Documentation templates
- [MkDocs](https://www.mkdocs.org/) - Static site generator for documentation
