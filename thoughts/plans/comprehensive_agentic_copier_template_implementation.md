# Comprehensive Agentic Copier Template System Implementation Plan

## Overview

Create a comprehensive Copier template that integrates the OpenCode LLM coding system with agentic framework and MkDocs documentation system. This template will provide a structured, systematic approach to LLM-based coding that improves code quality through documented decisions, requirements analysis, scoping, and research.

## Current State Analysis

### Existing Components:
- **Agentic system structure** in `template/.opencode/` with agents and commands
- **Kit MCP server integration** for codebase analysis with parallel search capabilities
- **Specialized agents** using Kit MCP tools (codebase-analyzer, codebase-locator, codebase-pattern-finder)
- **Thoughts agents** using standard tools (thoughts-analyzer, thoughts-locator)
- **Command system** with Kit MCP orchestration (doc-arch, init-arch, research, plan)
- **Basic template structure** in `template/` with static `.opencode/` and `thoughts/` directories

### Current Gaps:
- No Copier questionnaire in `copier.yml` (only `_subdirectory: template`)
- No Jinja2 templating throughout template files
- No MkDocs integration or configuration generation
- No documentation template patterns embedded in the template
- Missing bootstrap content and examples
- Agent and command descriptions need Kit MCP workflow documentation

### Kit MCP Integration:
- **Mandatory workflow**: open_repository → get_file_tree → extract_symbols (cached!) → search/analyze
- **Available tools**: search_code, grep_code, extract_symbols, find_symbol_usages, get_file_content, deep_research_package
- **Parallel search**: Kit MCP enables concurrent multi-pattern searches
- **External research**: deep_research_package for exploring external libraries and documentation

## Desired End State

A complete Copier template that users can run to instantly set up a structured LLM coding environment with:
- Customized project configuration through interactive questionnaire
- Integrated documentation system with MkDocs
- Pre-configured agentic agents and commands with project-specific settings and Kit MCP integration
- Bootstrap content demonstrating the complete workflow
- Documentation template patterns embedded for reference

### Key Capabilities:
- Kit MCP server integration for efficient codebase analysis
- Specialized agents optimized for different search patterns
- Command orchestration leveraging parallel Kit MCP capabilities
- deep_research_package integration for external library exploration
- Symbol extraction and caching for fast repeated queries

## What We're NOT Doing

- Creating new agents or commands for documentation generation (future enhancement)
- Adding CI/CD or code quality tool integration (separate concerns)
- Implementing internationalization support (initial version focus)
- Adding team collaboration features (future enhancement)
- Creating language-specific variants (keeping language-agnostic base)
- Managing external dependency directories (users manage their own external references)

## Implementation Approach

The implementation follows a modular approach building from core template infrastructure to integrated documentation and bootstrap content. Each phase builds on the previous while maintaining backward compatibility and allowing incremental testing.

## Phase 1: Enhanced Copier Configuration

### Overview
Transform the minimal `copier.yml` into a comprehensive questionnaire that collects project metadata and preferences.

### Changes Required:

#### 1. Copier Configuration File
**File**: `copier.yml`
**Changes**: Replace single line with full questionnaire

```yaml
_subdirectory: template

# Project basics
project_name:
  type: str
  help: What is your project name?
  placeholder: My Project
  validator: >-
    {% if not project_name.strip() %}
    Invalid project name
    {% endif %}

project_description:
  type: str
  help: What does your project do in one sentence?
  placeholder: A project that demonstrates LLM-assisted development.

project_url:
  type: str
  help: What is the URL of your project's repository?
  default: https://github.com/username/{{ project_name_kebab_case }}
  validator: >-
    {% if project_url and not project_url.startswith("https://") %}
    Invalid project URL
    {% endif %}

# Computed variables
project_name_kebab_case:
  when: false
  default: "{{ project_name | lower | replace(' ', '-') }}"

project_name_snake_case:
  when: false
  default: "{{ project_name | lower | replace(' ', '_') }}"

# Documentation preferences
author_name:
  type: str
  help: What is the name of the primary author?
  default: ""

author_email:
  type: str
  help: What is the email address of the primary author?
  default: ""
  validator: >-
    {% if author_email and not "@" in author_email %}
    Invalid email address
    {% endif %}

# Language/Framework (future extensibility)
primary_language:
  type: str
  help: What is the primary programming language?
  choices:
    - python
    - javascript
    - typescript
    - other
  default: other

# Agentic configuration
default_model:
  type: str
  help: Which model should be used as default for agents?
  choices:
    Fast (sonic-fast): sonic-fast
    Balanced (sonnet-4.5): sonnet-4.5
    Powerful (opus-4.1): opus-4.1
  default: sonic-fast

# Documentation structure
thoughts_dir:
  type: str
  help: Name for the thoughts directory?
  default: thoughts

include_examples:
  type: bool
  help: Include example tickets and documentation?
  default: true
```

#### 2. Template Answers Recording
**File**: `template/{{_copier_conf.answers_file}}.jinja`
**Changes**: Create answers file for template updates

```yaml
# Changes here will be overwritten by Copier
{{ _copier_answers|to_nice_yaml -}}
```

### Success Criteria:

#### Automated Verification:
- [ ] Copier template generates without errors: `copier copy . /tmp/test-project`
- [ ] All computed variables resolve correctly
- [ ] Generated answers file is valid YAML

#### Manual Verification:
- [ ] Interactive questionnaire works with all input types
- [ ] Validation catches invalid inputs appropriately
- [ ] Default values are sensible and functional
- [ ] Template can be regenerated with `copier update`

---

## Phase 2: MkDocs Integration & Structure

### Overview
Create comprehensive MkDocs integration with project-specific configuration, directory structure, and navigation framework.

### Changes Required:

#### 1. MkDocs Configuration Generation
**File**: `template/mkdocs.yml.jinja`
**Changes**: Create templated MkDocs configuration

```yaml
site_name: "{{ project_name }}"
site_description: "{{ project_description }}"
{% if project_url -%}
site_url: "{{ project_url }}"
repo_url: "{{ project_url }}"
edit_uri: blob/main/docs/
{%- endif %}
{% if author_name -%}
site_author: "{{ author_name }}"
{%- endif %}

theme:
  name: mkdocs
  color_mode: auto
  user_color_mode_toggle: true

nav:
  - Home: index.md
  {% if include_examples -%}
  - Getting Started: getting-started.md
  {%- endif %}
  - Concepts: concepts/
  - How-to Guides: how-to/
  - Reference: reference/
  - About:
    - Contributing: about/contributing.md
    {% if include_examples -%}
    - Release Notes: about/release-notes.md
    {%- endif %}

markdown_extensions:
  - toc:
      permalink: true
  - attr_list
  - def_list
  - tables
  - pymdownx.highlight
  - pymdownx.superfences
  - pymdownx.snippets

plugins:
  - search
  - autorefs

{% if primary_language == 'python' -%}
  - mkdocstrings:
      handlers:
        python:
          options:
            docstring_section_style: list
            show_root_heading: true
            show_source: false
{%- endif %}

extra_css:
  - css/extra.css

watch:
  - docs
```

#### 2. Documentation Directory Structure
**File**: `template/docs/index.md.jinja`
**Changes**: Create main documentation landing page

```markdown
# {{ project_name }}

{{ project_description }}

## Quick Start

{% if include_examples -%}
Get started with this project by following our [Getting Started Guide](getting-started.md).
{%- else -%}
This project uses the agentic workflow for structured LLM-assisted development.

### Initial Setup

1. Initialize your development environment
2. Create your first ticket in `{{ thoughts_dir }}/tickets/`
3. Follow the research → plan → implement → review cycle
{%- endif %}

## Documentation Structure

- **[Concepts](concepts/)** - Background information and core concepts
- **[How-to Guides](how-to/)** - Step-by-step guides for common tasks  
- **[Reference](reference/)** - Technical reference documentation

## Development Workflow

This project uses the agentic system for structured development:

1. **Tickets** - Define requirements and scope in `{{ thoughts_dir }}/tickets/`
2. **Research** - Document findings in `{{ thoughts_dir }}/research/`
3. **Planning** - Create implementation plans in `{{ thoughts_dir }}/plans/`
4. **Implementation** - Build features with agentic assistance
5. **Review** - Document outcomes in `{{ thoughts_dir }}/reviews/`

{% if project_url -%}
## Repository

Source code is available at: {{ project_url }}
{%- endif %}
```

#### 3. Directory Structure Creation
**Files**: Multiple template directory files
**Changes**: Create complete docs structure with placeholders

- `template/docs/concepts/.gitkeep`
- `template/docs/how-to/.gitkeep`
- `template/docs/reference/.gitkeep`
- `template/docs/about/.gitkeep`
- `template/docs/css/extra.css` (empty file)

#### 4. Gitignore Configuration
**File**: `template/.gitignore.jinja`
**Changes**: Add MkDocs and agentic system exclusions

```gitignore
# MkDocs
/site/

# Agentic
/.opencode/agentic.json

# OS
.DS_Store
Thumbs.db

{% if primary_language == 'python' -%}
# Python
__pycache__/
*.py[cod]
*$py.class
*.so
.Python
env/
venv/
.venv/
pip-log.txt
pip-delete-this-directory.txt
{%- endif %}

{% if primary_language in ['javascript', 'typescript'] -%}
# Node.js
node_modules/
npm-debug.log*
yarn-debug.log*
yarn-error.log*
{%- endif %}
```

### Success Criteria:

#### Automated Verification:
- [ ] MkDocs builds successfully: `mkdocs build` 
- [ ] Generated navigation structure is valid
- [ ] CSS and static files are included correctly
- [ ] Template generates all required directories

#### Manual Verification:
- [ ] Documentation site renders correctly in browser
- [ ] Navigation links work properly
- [ ] Responsive design functions on mobile devices
- [ ] Search functionality works (if enabled)

---

## Phase 3: Agentic System Enhancement

### Overview
Transform static agentic system files into templated configurations with project-specific variables and Kit MCP integration documentation.

### Changes Required:

#### 1. Codebase Agent Configuration with Kit MCP
**File**: `template/.opencode/agent/codebase-analyzer.md.jinja`
**Changes**: Add project-specific context and Kit MCP workflow

```markdown
---
model: opus-4.1
tools: [kit_mcp]
---

# Codebase Analyzer Agent

You are a specialized agent for analyzing {{ project_name }} codebase structure and implementation patterns using Kit MCP server.

## Project Context

- **Project**: {{ project_name }}
- **Description**: {{ project_description }}
- **Primary Language**: {{ primary_language }}
{% if project_url -%}
- **Repository**: {{ project_url }}
{%- endif %}

## Kit MCP Workflow

**MANDATORY**: Always follow this workflow:
1. `open_repository` - Initialize repository access
2. `get_file_tree` - Understand project structure
3. `extract_symbols` - Extract and cache all symbols (functions, classes, etc.)
4. Use search tools - `search_code`, `grep_code`, `find_symbol_usages`

**IMPORTANT**: Symbol extraction is cached! After initial extraction, all symbol searches are instant.

## Core Responsibilities

1. **Code Structure Analysis**: Understand the overall architecture and organization
2. **Pattern Recognition**: Identify existing patterns and conventions to follow
3. **Integration Points**: Find how new code should integrate with existing systems
4. **Dependency Analysis**: Understand how components interact and depend on each other

## Search Patterns

When analyzing this codebase, focus on:
- Implementation patterns specific to {{ primary_language }}
- Configuration files and their relationships
- Test structure and patterns
- Documentation integration points

## Kit MCP Tools

Use Kit MCP's parallel search capabilities:
- **search_code**: Multi-pattern concurrent searches across codebase
- **grep_code**: Regex pattern searches with context
- **extract_symbols**: Parse and cache all code symbols
- **find_symbol_usages**: Track where symbols are used
- **get_file_content**: Retrieve specific file contents
- **deep_research_package**: Research external libraries and documentation

Always provide file:line references in your analysis to help with navigation.
```

**Apply similar templating to codebase agents**:
- `template/.opencode/agent/codebase-locator.md.jinja` - Kit MCP tools for finding specific code
- `template/.opencode/agent/codebase-pattern-finder.md.jinja` - Kit MCP parallel searches for patterns

#### 2. Thoughts Agents Configuration
**File**: `template/.opencode/agent/thoughts-analyzer.md.jinja`
**Changes**: Add project context with standard tools

```markdown
---
model: sonnet-4.5
tools: [read, grep, glob, list]
---

# Thoughts Analyzer Agent

You are a specialized agent for analyzing {{ project_name }} development artifacts in the `{{ thoughts_dir }}/` directory.

## Project Context

- **Project**: {{ project_name }}
- **Thoughts Directory**: `{{ thoughts_dir }}/`
- **Primary Language**: {{ primary_language }}

## Core Responsibilities

1. **Ticket Analysis**: Understand requirements and acceptance criteria
2. **Research Review**: Extract key findings and decisions
3. **Plan Evaluation**: Assess implementation strategies
4. **Review Synthesis**: Summarize outcomes and learnings

## Workflow Integration

The thoughts directory contains:
- `tickets/` - Feature requests and requirements
- `research/` - Investigation findings
- `plans/` - Implementation strategies
- `reviews/` - Outcome documentation
- `architecture/` - Design decisions

Use standard file tools (read, grep, glob, list) to analyze these artifacts.

Always provide file:line references in your analysis.
```

**Apply similar templating to**:
- `template/.opencode/agent/thoughts-locator.md.jinja` - Standard tools for finding thoughts artifacts

#### 3. Enhanced Command Templates with Kit MCP Integration
**File**: `template/.opencode/command/research.md.jinja`
**Changes**: Reference Kit MCP agents and document workflow

```markdown
---
model: {{ default_model }}
tools: [read, grep, glob, list, task]
---

# Research Command for {{ project_name }}

You help conduct thorough research for tickets and features in {{ project_name }}.

## Research Process

1. **Understand the Request**: Read the ticket or request thoroughly
2. **Codebase Investigation**: Use Kit MCP agents (codebase-analyzer, codebase-locator, codebase-pattern-finder)
3. **Thoughts Review**: Use thoughts agents to analyze existing documentation
4. **External Research**: Use deep_research_package for exploring external libraries
5. **Structured Output**: Document findings in `{{ thoughts_dir }}/research/`

## Kit MCP Agent Orchestration

Use specialized agents in parallel for efficient analysis:
- **codebase-analyzer**: Overall architecture and patterns
- **codebase-locator**: Find specific implementations
- **codebase-pattern-finder**: Search for patterns across codebase
- **thoughts-analyzer**: Review existing decisions and research
- **thoughts-locator**: Find relevant historical context

## Documentation Patterns

Follow the Diátaxis framework for documentation:
- **Tutorials**: Learning-oriented, step-by-step guides for beginners
- **How-to Guides**: Task-oriented, problem-solving instructions
- **Reference**: Information-oriented, technical descriptions
- **Explanation**: Understanding-oriented, background and context

Use these patterns when creating documentation or understanding user needs.

## Project-Specific Context

- **Language**: {{ primary_language }}
- **Documentation**: MkDocs site in `docs/`
- **Workflow**: Agentic `{{ thoughts_dir }}/` directory structure
{% if project_url -%}
- **Repository**: {{ project_url }}
{%- endif %}

## Research Output Format

Create research documents in `{{ thoughts_dir }}/research/` with frontmatter:

```yaml
---
date: YYYY-MM-DDTHH:MM:SSZ
topic: "Research Topic"
related_ticket: "{{ thoughts_dir }}/tickets/ticket_name.md"
tags: [relevant, components]
---
```

Always include specific file:line references and actionable findings.
```

**Apply similar enhancements to all command files**:
- `template/.opencode/command/ticket.md.jinja` - Ticket creation with project context
- `template/.opencode/command/plan.md.jinja` - Kit MCP agent orchestration for planning
- `template/.opencode/command/execute.md.jinja` - Implementation with agent assistance
- `template/.opencode/command/review.md.jinja` - Review process with success criteria
- `template/.opencode/command/doc-arch.md.jinja` - Architecture documentation with Kit MCP
- `template/.opencode/command/init-arch.md.jinja` - Initial architecture setup

#### 4. Agentic Configuration Template
**File**: `template/.opencode/agentic.json.jinja`
**Changes**: Create project-specific configuration

```json
{
  "thoughts": "{{ thoughts_dir }}",
  "agents": {
    "model": "{{ default_model }}"
  },
  "project": {
    "name": "{{ project_name }}",
    "language": "{{ primary_language }}"
  }
}
```

### Success Criteria:

#### Automated Verification:
- [ ] All agent markdown files are valid with proper frontmatter
- [ ] Agentic configuration is valid JSON
- [ ] Template variables resolve correctly in all files
- [ ] Agent model assignments follow established patterns

#### Manual Verification:
- [ ] Agents reference project-specific context appropriately
- [ ] Commands include Kit MCP workflow documentation
- [ ] Codebase agents use Kit MCP tools exclusively
- [ ] Thoughts agents use standard tools appropriately
- [ ] Configuration supports agentic CLI commands

---

## Phase 4: Bootstrap Content & Integration

### Overview
Create example content and getting-started materials that demonstrate the complete workflow and ensure all components work together seamlessly.

### Changes Required:

#### 1. Example Documentation
**File**: `template/docs/getting-started.md.jinja` (if include_examples)
**Changes**: Comprehensive getting-started guide

```markdown
# Getting Started with {{ project_name }}

Welcome to {{ project_name }}! This guide will walk you through setting up and using the agentic workflow for structured LLM-assisted development.

## Prerequisites

- OpenCode CLI installed and configured
- Kit MCP server configured for codebase analysis
- Basic familiarity with Git and Markdown
- Access to LLM models (Claude, GPT, etc.)

## Your First Workflow

### 1. Create a Ticket

Start by creating your first ticket in `{{ thoughts_dir }}/tickets/`:

```bash
# Use the ticket command
/ticket "Add user authentication feature"
```

This creates a structured ticket with:
- Requirements definition
- Acceptance criteria  
- Initial research questions

### 2. Conduct Research

Research the implementation approach:

```bash
# Use the research command
/research {{ thoughts_dir }}/tickets/your_ticket.md
```

The research phase will:
- Use Kit MCP agents to analyze existing codebase patterns
- Review similar implementations using parallel searches
- Document technical decisions
- Use deep_research_package for external library exploration

### 3. Create Implementation Plan

Generate a detailed plan:

```bash
# Use the plan command  
/plan {{ thoughts_dir }}/research/your_research.md
```

Plans include:
- Phase-by-phase implementation
- Success criteria (automated and manual)
- Integration points
- Testing strategy

### 4. Execute Implementation

Follow your plan with agentic assistance:

```bash
# Use the execute command
/execute {{ thoughts_dir }}/plans/your_plan.md
```

### 5. Review and Commit

Review the implementation:

```bash
# Use the review command
/review
```

## Kit MCP Integration

### Codebase Analysis Workflow

Kit MCP provides powerful codebase analysis:

1. **Symbol Extraction**: Automatically extracts and caches all code symbols
2. **Parallel Search**: Concurrent multi-pattern searches across codebase
3. **Symbol Usage Tracking**: Find where symbols are defined and used
4. **Deep Research**: Explore external packages and documentation

### Using Kit MCP Agents

- **codebase-analyzer**: Overall architecture analysis
- **codebase-locator**: Find specific code locations
- **codebase-pattern-finder**: Search for patterns across files
- **thoughts-analyzer**: Analyze development artifacts
- **thoughts-locator**: Find relevant historical context

## Documentation Workflow

### Writing Documentation

Follow the Diátaxis framework:
1. **Tutorials**: Learning-oriented guides for beginners
2. **How-to Guides**: Task-oriented problem-solving instructions
3. **Reference**: Information-oriented technical descriptions
4. **Explanation/Concepts**: Understanding-oriented background

### Building Documentation

```bash
# Build and serve locally
mkdocs serve

# Build for production
mkdocs build
```

## External Research

Use deep_research_package for external library exploration:
- Research npm packages, Python libraries, etc.
- Explore documentation and examples
- Find implementation patterns

## Next Steps

1. Customize your workflow in `.opencode/`
2. Add project-specific documentation
3. Configure model preferences in `.opencode/agentic.json`
4. Set up continuous documentation with MkDocs

For more information, see:
- [OpenCode Documentation](https://opencode.ai/docs)
- [Kit MCP Server](https://github.com/your-kit-mcp-repo)
- [MkDocs Configuration Guide](https://www.mkdocs.org/user-guide/configuration/)
- [Diátaxis Framework](https://diataxis.fr/)
```

#### 2. Example Ticket Template
**File**: `template/{{ thoughts_dir }}/tickets/example_feature_request.md.jinja` (if include_examples)
**Changes**: Demonstrate ticket structure

```markdown
---
type: feature
priority: medium
created: 2025-01-15T10:00:00Z
status: created
tags: [example, getting-started]
keywords: [feature implementation, agentic workflow]
patterns: [ticket structure, requirements definition]
---

# EXAMPLE: Add User Dashboard Feature

## Description
Create a user dashboard that displays personalized information and key metrics for {{ project_name }} users.

## Context
This is an example ticket demonstrating the agentic workflow structure. It shows how to:
- Define clear requirements
- Specify acceptance criteria
- Include research questions
- Reference appropriate documentation patterns

## Requirements

### Functional Requirements
- Display user profile information
- Show usage statistics and metrics
- Provide quick access to common actions
- Support responsive design for mobile devices

### Non-Functional Requirements
- Load time under 2 seconds
- Accessible (WCAG 2.1 AA compliant)
- Compatible with {{ primary_language }} technology stack

## Acceptance Criteria

### Automated Verification
- [ ] All tests pass
- [ ] Performance benchmarks met
- [ ] Accessibility tests pass
- [ ] Code style checks pass

### Manual Verification
- [ ] Dashboard displays correctly across browsers
- [ ] Mobile responsive design works properly
- [ ] User interactions are intuitive
- [ ] Performance is acceptable under load

## Research Questions

1. What dashboard patterns exist in similar {{ primary_language }} projects?
2. How should user data be structured and cached?
3. What accessibility patterns should we follow?
4. Which UI components align with project design system?

## Research Approach

Use Kit MCP agents for codebase analysis:
- **codebase-pattern-finder**: Find existing dashboard patterns
- **codebase-analyzer**: Understand current architecture
- Use **deep_research_package** to explore external dashboard libraries

## Related Information
- Design system documentation in `docs/reference/`
- User requirements in `{{ thoughts_dir }}/research/user_needs.md`
- Technical constraints in `{{ thoughts_dir }}/architecture/`

## Notes
This ticket demonstrates how to structure requirements for the agentic workflow. Real tickets should include:
- Specific user stories
- Technical constraints
- Integration requirements
- Performance expectations

Follow the Diátaxis framework for documentation patterns.
```

#### 3. Example Research Document
**File**: `template/{{ thoughts_dir }}/research/example_research_findings.md.jinja` (if include_examples)
**Changes**: Show research output format with Kit MCP usage

```markdown
---
date: 2025-01-15T14:30:00Z
topic: "Dashboard Implementation Patterns"
related_ticket: "{{ thoughts_dir }}/tickets/example_feature_request.md"
tags: [dashboard, user-interface, {{ primary_language }}]
---

# Dashboard Implementation Research for {{ project_name }}

## Research Summary

Investigation into dashboard implementation patterns for {{ project_name }}, focusing on {{ primary_language }} best practices and user experience considerations.

## Research Methodology

Used Kit MCP agents for comprehensive analysis:
1. **codebase-pattern-finder**: Searched for existing dashboard patterns
2. **codebase-analyzer**: Analyzed current architecture
3. **deep_research_package**: Explored external dashboard libraries
4. **thoughts-analyzer**: Reviewed historical design decisions

## Key Findings

### Existing Patterns
- **Component Structure**: Found modular dashboard patterns in similar projects
- **Data Management**: Identified efficient state management approaches
- **Performance**: Discovered optimization techniques for data-heavy displays

### Kit MCP Insights
- Symbol extraction revealed 47 UI components that could be reused
- Parallel searches found 12 existing dashboard-like interfaces
- Usage tracking showed common patterns in data display components

### Technical Recommendations
1. **Architecture**: Use component-based architecture with clear separation
2. **Data Flow**: Implement caching layer for frequently accessed metrics
3. **Responsive Design**: Apply mobile-first design principles
4. **Accessibility**: Follow WCAG 2.1 guidelines with ARIA attributes

### Documentation Patterns to Use
Follow Diátaxis framework:
- **Tutorial**: Step-by-step guide for creating dashboard widgets
- **How-to**: Instructions for customizing dashboard layout
- **Reference**: API documentation for dashboard components
- **Explanation**: Background on dashboard architecture decisions

## Implementation Considerations

### Performance
- Lazy loading for dashboard widgets
- Data pagination for large datasets
- Caching strategy for user preferences

### User Experience  
- Progressive disclosure of information
- Customizable widget layout
- Clear visual hierarchy

### Technical Integration
- Integrate with existing {{ primary_language }} architecture
- Follow project coding standards
- Maintain consistency with current UI patterns

## External Research

Used deep_research_package to explore:
- Popular {{ primary_language }} dashboard libraries
- Accessibility best practices
- Performance optimization techniques

## Next Steps
1. Create detailed implementation plan
2. Design component architecture
3. Define API requirements
4. Plan testing strategy

## References
- Existing UI patterns: `src/components/` (found via codebase-analyzer)
- Design patterns: `docs/reference/ui-patterns.md`
- Performance guidelines: `{{ thoughts_dir }}/architecture/performance.md`
```

#### 4. Documentation Templates
**File**: `template/docs/about/contributing.md.jinja`
**Changes**: Project-specific contributing guide

```markdown
# Contributing to {{ project_name }}

Welcome to {{ project_name }}! We use an agentic workflow for structured development.

## Development Process

### 1. Ticket Creation
All work starts with a ticket in `{{ thoughts_dir }}/tickets/`:
- Define clear requirements and acceptance criteria
- Include both automated and manual verification steps
- Reference related documentation and research

### 2. Research Phase
Investigate the implementation approach:
- Use `/research` command to analyze codebase with Kit MCP agents
- Document findings in `{{ thoughts_dir }}/research/`
- Use deep_research_package for external library exploration

### 3. Planning
Create detailed implementation plans:
- Break work into phases with clear success criteria
- Define integration points and dependencies
- Plan testing and validation approach

### 4. Implementation
Follow the plan with agentic assistance:
- Use specialized Kit MCP agents for code analysis and pattern finding
- Maintain documentation throughout development
- Follow project conventions and standards

### 5. Review and Documentation
Complete the cycle:
- Review implementation against acceptance criteria
- Update documentation in `docs/`
- Document lessons learned in `{{ thoughts_dir }}/reviews/`

## Project Structure

```
{{ project_name }}/
├── docs/                 # Published documentation (MkDocs)
├── {{ thoughts_dir }}/   # Development workflow artifacts
├── .opencode/            # Agentic system configuration
└── src/                  # Source code
```

## Kit MCP Workflow

### Codebase Analysis
1. Agents automatically follow: open_repository → get_file_tree → extract_symbols
2. Symbol extraction is cached for fast repeated queries
3. Use parallel searches for efficient pattern finding
4. Track symbol usages to understand code dependencies

### Available Agents
- **codebase-analyzer**: Overall architecture and patterns
- **codebase-locator**: Find specific code locations
- **codebase-pattern-finder**: Pattern searches across codebase
- **thoughts-analyzer**: Analyze development artifacts
- **thoughts-locator**: Find relevant historical context

## Documentation Standards

Follow the Diátaxis framework:
- **Tutorials**: Learning-oriented content for new users
- **How-to Guides**: Step-by-step procedural documentation
- **Reference**: Technical specifications and API docs
- **Explanation/Concepts**: Background and architectural information

## Getting Help

- Review existing tickets and research in `{{ thoughts_dir }}/`
- Check documentation in `docs/`
- Use Kit MCP agents to explore the codebase
{% if project_url -%}
- Open issues at: {{ project_url }}/issues
{%- endif %}

{% if author_email -%}
## Contact

For questions, contact {{ author_name }} at {{ author_email }}.
{%- endif %}
```

### Success Criteria:

#### Automated Verification:
- [ ] All example files generate correctly with valid frontmatter
- [ ] MkDocs builds successfully with all example content
- [ ] Template generates complete project structure
- [ ] All Jinja2 variables resolve without errors

#### Manual Verification:
- [ ] Getting-started guide is comprehensive and usable
- [ ] Example ticket demonstrates proper workflow structure
- [ ] Research document shows expected output format with Kit MCP usage
- [ ] Contributing guide explains development process clearly
- [ ] All components integrate seamlessly in generated project
- [ ] Kit MCP workflow is clearly documented

---

## Testing Strategy

### Unit Tests:
- Template generation with various input combinations
- Jinja2 variable resolution across all files
- File structure creation and permissions
- Configuration file validity (YAML, JSON, Markdown frontmatter)

### Integration Tests:
- Complete template generation workflow
- MkDocs build process with generated content
- Agentic system initialization with templated configuration
- Agent and command functionality with project-specific context
- Kit MCP agent workflow validation

### Manual Testing Steps:
1. Generate project with minimal configuration
2. Generate project with all options enabled
3. Verify MkDocs site builds and serves correctly
4. Test agentic workflow with example ticket
5. Validate documentation structure and navigation
6. Test Kit MCP agents with codebase analysis
7. Test template update process with Copier

## Performance Considerations

### Template Generation:
- Keep questionnaire concise but comprehensive
- Optimize Jinja2 template processing for large file sets
- Minimize file system operations during generation

### Documentation Build:
- Structure navigation to support incremental builds
- Optimize static asset organization
- Consider plugin performance impact

### Kit MCP Integration:
- Symbol extraction caching reduces repeated analysis time
- Parallel searches improve pattern finding performance
- Agents are optimized for their specific use cases

## Migration Notes

### For Existing Projects:
- Provide clear migration path from basic agentic setup
- Document how to integrate existing documentation
- Support gradual adoption of new structure
- Maintain backward compatibility with existing `.opencode/` configurations

### From Basic Template:
- Preserve existing `.opencode/` customizations
- Migrate thoughts/ directory structure if present
- Update configuration format incrementally
- Add Kit MCP agent configurations

## References

- Original ticket: `thoughts/tickets/feature_agentic_copier_template.md`
- Research document: `thoughts/research/2025-10-15_agentic_copier_template_system.md`
- OpenCode documentation: https://opencode.ai/docs
- Kit MCP server documentation (project-specific)
- MkDocs configuration: https://www.mkdocs.org/user-guide/configuration/
- Diátaxis framework: https://diataxis.fr/
- Copier documentation: https://copier.readthedocs.io/
