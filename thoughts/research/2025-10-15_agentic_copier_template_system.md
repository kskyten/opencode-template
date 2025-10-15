---
date: 2025-10-15T14:26:25+03:00
git_commit: no-git-repo
branch: no-git-repo
repository: opencode
topic: "Comprehensive Agentic Copier Template System Research"
tags: [research, codebase, copier, agentic, mkdocs, documentation, integration]
last_updated: 2025-10-15T14:26:25+03:00
---

## Ticket Synopsis

FEATURE-001 aims to create a comprehensive Copier template that integrates the OpenCode LLM coding system with agentic framework, MkDocs documentation system, and Good Docs Project templates. The goal is to provide a structured, systematic approach to LLM-based coding that improves code quality through documented decisions, requirements analysis, scoping, and research.

## Summary

The research reveals a sophisticated foundation with all core components present but lacking integration:

- **Complete agentic system** with 6 agents and 6 commands available in `lib/agentic/`
- **Basic template structure** exists in `template/` with `.opencode/` and `thoughts/` directories
- **Comprehensive documentation templates** available in `lib/tgdp-templates/` (25+ templates)
- **Full MkDocs system** ready for integration with themes and plugins
- **Missing integration layer** requiring Copier questionnaire, Jinja2 templating, and component coordination

## Detailed Findings

### Agentic System Architecture

The agentic system provides a complete CLI-based distribution system with modular agents:

- **Core CLI**: `lib/agentic/src/cli/index.ts:1-149` - Main entry point with command routing
- **Agent Distribution**: `lib/agentic/src/cli/pull.ts:42-115` - Copies agents to projects with model substitution
- **Configuration Management**: `lib/agentic/src/cli/config.ts:100-129` - Manages `agentic.json` settings
- **Project Initialization**: `lib/agentic/src/cli/init.ts:13-131` - Creates `.opencode/` and `thoughts/` structure

**Agent Definitions** (`lib/agentic/agent/`):
- 6 specialized agents: codebase-analyzer, codebase-locator, codebase-pattern-finder, thoughts-analyzer, thoughts-locator, web-search-researcher
- Model assignment patterns: claude-opus-4.1 for analysis, sonnet-4.5 for research, sonic-fast as default
- Tool permissions: Granular control (read/grep/glob enabled, write/edit disabled for analysis agents)

**Command Workflow** (`lib/agentic/command/`):
- 6 commands implementing ticket → research → plan → execute → commit → review cycle
- Each command orchestrates multiple agents for specialized tasks
- Integration with OpenCode through frontmatter configuration

### Current Template Draft Analysis

The template provides basic structure but lacks templating and integration:

**Current Structure** (`template/`):
- `.opencode/` directory with all agents and commands copied from `lib/agentic/`
- `thoughts/` directory with standard subdirectories (architecture, tickets, research, plans, reviews)
- Environment protection plugin for security

**Missing Components**:
- **No Copier questionnaire**: `copier.yml:1` only defines `_subdirectory: template`
- **No Jinja2 templating**: All files are static copies without variable substitution
- **No MkDocs integration**: Missing `mkdocs.yml` and `docs/` directory
- **No TGDP integration**: Good Docs templates not included in template generation

### MkDocs and Good Docs Integration Architecture

**MkDocs Configuration Patterns** (`lib/mkdocs/mkdocs.yml:1-80`):
- Site metadata, theme configuration, navigation structure
- Plugin system for search, redirects, and extensions
- Build process with template rendering and static file copying

**Good Docs Project Templates** (`lib/tgdp-templates/index.json:1-663`):
- 25+ templates organized in 3 packs: core (concept, how-to, reference), community (contributing, changelog), misc (glossary, quickstart)
- Each template includes: template file, guide, resources, process documentation, examples
- Template metadata with contributors, last updated, and pack categorization

**Integration Pattern**:
```
project/
├── .opencode/          # Agentic system
├── docs/               # MkDocs documentation
│   ├── concepts/      # TGDP concept templates
│   ├── guides/        # TGDP how-to templates
│   └── reference/     # TGDP reference templates
├── thoughts/          # Agentic workflow artifacts
└── mkdocs.yml        # Generated configuration
```

### Frontmatter Schema Patterns

**Ticket Schema** (`thoughts/tickets/feature_agentic_copier_template.md:1-10`):
```yaml
type: feature                    # [bug|feature|debt]
priority: high                   # [high|medium|low]
status: created                  # [open|created|researched|planned|in-progress|complete]
tags: [copier, template, agentic]
keywords: [searchable terms]
patterns: [implementation patterns]
```

**Research Document Schema**:
```yaml
date: 2025-01-15T10:30:00Z
git_commit: abc123def456
branch: feature/branch
repository: project-name
topic: "Research Topic"
tags: [relevant, components]
```

### Copier Template Patterns

**Advanced Configuration Pattern** (`lib/pylib/copier.yml:1-100`):
- User prompts with validation, choices, and conditional questions
- Computed variables for naming conventions (kebab-case, snake_case)
- Template lifecycle support with answers file recording

**Jinja2 Templating Patterns**:
- Variable substitution: `{{project_name}}`, `{{module_name}}`
- Conditional content: `{%- if condition %}...{%- endif %}`
- Dynamic file naming: `{{project_name_snake_case}}/`
- Answers file recording: `{{_copier_answers|to_nice_yaml}}`

## Code References

- `lib/agentic/src/cli/index.ts:1-149` - Main CLI entry point and command routing
- `lib/agentic/agent/codebase-analyzer.md:1-18` - Agent frontmatter configuration pattern
- `template/.opencode/agent/` - Current template agent definitions (6 files)
- `lib/tgdp-templates/index.json:1-663` - Good Docs Project template catalog
- `lib/mkdocs/mkdocs.yml:1-80` - MkDocs configuration example
- `lib/pylib/copier.yml:1-100` - Advanced Copier configuration with questionnaire
- `thoughts/tickets/feature_agentic_copier_template.md:1-112` - Original feature requirements

## Architecture Insights

### Design Decisions Made
- **Custom frontmatter schemas** optimized for agentic workflow with machine-readable metadata
- **Pre-configured agent definitions** with sensible model defaults (opus for analysis, sonnet for research)
- **Manual migration approach** for existing projects to start simple
- **Git-based workflow integration** using submodules/symlinks for thought sharing
- **Language-agnostic base system** with specialization capabilities

### Integration Approach
- **Modular file structure** where each agent/command is standalone markdown file
- **Configuration-driven** using `agentic.json` for project-specific settings
- **Template distribution** via CLI tool with hash-based version management
- **Three-phase research pattern** (locate → find patterns → analyze) for structured investigation

### Technical Implementation Strategy
1. **Copier questionnaire** to collect project metadata and preferences
2. **Template variable substitution** throughout agent configurations and documentation
3. **MkDocs configuration generation** with navigation mapping TGDP templates
4. **Directory structure creation** with proper `.gitkeep` files and organization
5. **Model configuration** based on task complexity and user preferences

## Historical Context (from thoughts/)

### Design Evolution
- `thoughts/prompts/agentic-template.md` - Original design request emphasizing structured LLM coding
- `thoughts/prompts/core-features.md` - Core features definition for systematic approach
- `thoughts/prompts/feature-scoping-*.md` - Scoping decisions for frontmatter schemas and team collaboration

### External Documentation
- `thoughts/external-docs/copier-quickstart.md` - Copier template system patterns and best practices
- `thoughts/external-docs/mkdocs-getting-started.md` - MkDocs configuration and build processes

## Related Research

This research builds on the foundational work in:
- Agentic system architecture (`lib/agentic/docs/`)
- Template system capabilities (`lib/pylib/` copier example)
- Documentation integration patterns (`lib/mkdocs/` and `lib/tgdp-templates/`)

## Open Questions

1. **TGDP Template Mapping**: How to best map Good Docs templates to MkDocs navigation structure?
2. **Model Selection UI**: Should Copier questionnaire include per-agent model selection or use categories?
3. **Thoughts/Docs Integration**: Should `thoughts/` content be included in MkDocs site or kept separate?
4. **External Dependencies**: How to structure the gitignored directory for external documentation?
5. **Update Strategy**: How to handle template updates while preserving local customizations?

## Next Steps

1. **Enhance Copier Configuration**: Add comprehensive questionnaire for project customization
2. **Implement Jinja2 Templating**: Add variable substitution throughout template files
3. **Create MkDocs Integration**: Generate `mkdocs.yml` and `docs/` structure with TGDP templates
4. **Add Bootstrap Content**: Include example tickets and getting-started guide
5. **Test Integration**: Verify complete workflow from template generation to documentation build
