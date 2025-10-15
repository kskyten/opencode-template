# Comprehensive Agentic Copier Template System Implementation Plan

## Overview

Create a comprehensive Copier template that integrates the OpenCode LLM coding system with agentic framework, MkDocs documentation system, and Good Docs Project templates. This template will provide a structured, systematic approach to LLM-based coding that improves code quality through documented decisions, requirements analysis, scoping, and research.

## Current State Analysis

### Existing Components:
- **Complete agentic system** in `lib/agentic/` with 6 agents and 6 commands
- **Basic template structure** in `template/` with static `.opencode/` and `thoughts/` directories
- **Comprehensive TGDP templates** in `lib/tgdp-templates/` (25+ templates in 3 packs)
- **MkDocs system example** in `lib/mkdocs/` with full configuration patterns
- **Advanced Copier patterns** in `lib/pylib/copier.yml` with questionnaire and Jinja2 examples

### Current Gaps:
- No Copier questionnaire in `copier.yml:1` (only `_subdirectory: template`)
- No Jinja2 templating throughout template files
- No MkDocs integration or configuration generation
- No TGDP template references in agents/commands
- Missing bootstrap content and examples

## Desired End State

A complete Copier template that users can run to instantly set up a structured LLM coding environment with:
- Customized project configuration through interactive questionnaire
- Integrated documentation system with MkDocs and TGDP template references
- Pre-configured agentic agents and commands with project-specific settings
- Bootstrap content demonstrating the complete workflow
- External dependency management through `lib/` directory

### Key Discoveries:
- Agentic CLI system at `lib/agentic/src/cli/index.ts:1-149` provides complete distribution mechanism
- Agent template processing in `lib/agentic/src/cli/utils.ts` supports variable substitution
- MkDocs plugin system at `lib/mkdocs/mkdocs.yml:57-77` enables extensibility
- TGDP template catalog in `lib/tgdp-templates/index.json:1-663` provides structured template metadata

## What We're NOT Doing

- Creating new agents or commands for documentation generation (future enhancement)
- Adding CI/CD or code quality tool integration (separate concerns)
- Implementing internationalization support (initial version focus)
- Adding team collaboration features (future enhancement)
- Creating language-specific variants (keeping language-agnostic base)

## Implementation Approach

The implementation follows a modular approach building from core template infrastructure to integrated documentation and bootstrap content. Each phase builds on the previous while maintaining backward compatibility and allowing incremental testing.

## Phase 1: Enhanced Copier Configuration

### Overview
Transform the minimal `copier.yml` into a comprehensive questionnaire that collects project metadata and preferences, following patterns from `lib/pylib/copier.yml:3-100`.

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
Create comprehensive MkDocs integration with project-specific configuration, directory structure, and navigation framework that references TGDP templates.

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

#### 4. External Dependencies Directory
**File**: `template/lib/.gitkeep`
**Changes**: Create lib directory for external dependencies

**File**: `template/.gitignore.jinja`
**Changes**: Add lib contents to gitignore

```gitignore
# External dependencies (keep directory, ignore contents)
/lib/*
!/lib/.gitkeep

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
- [ ] External dependency directory is created but contents ignored

---

## Phase 3: Agentic System Enhancement

### Overview
Transform static agentic system files into templated configurations with project-specific variables and enhanced commands that reference TGDP templates.

### Changes Required:

#### 1. Agent Configuration Templating
**File**: `template/.opencode/agent/codebase-analyzer.md.jinja`
**Changes**: Add project-specific context to agent

```markdown
---
model: opus-4.1
tools: [read, grep, glob, list]
---

# Codebase Analyzer Agent

You are a specialized agent for analyzing {{ project_name }} codebase structure and implementation patterns.

## Project Context

- **Project**: {{ project_name }}
- **Description**: {{ project_description }}
- **Primary Language**: {{ primary_language }}
{% if project_url -%}
- **Repository**: {{ project_url }}
{%- endif %}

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

## External Dependencies

External documentation and dependencies are stored in `lib/` directory:
- Check `lib/tgdp-templates/` for documentation template patterns
- Look for project-specific external dependencies in `lib/`
- Reference patterns from similar projects when available

Always provide file:line references in your analysis to help with navigation.
```

**Apply similar templating to all agent files**:
- `template/.opencode/agent/codebase-locator.md.jinja`
- `template/.opencode/agent/codebase-pattern-finder.md.jinja`
- `template/.opencode/agent/thoughts-analyzer.md.jinja`
- `template/.opencode/agent/thoughts-locator.md.jinja`
- `template/.opencode/agent/web-search-researcher.md.jinja`

#### 2. Enhanced Command Templates
**File**: `template/.opencode/command/research.md.jinja`
**Changes**: Reference TGDP templates and project structure

```markdown
---
model: {{ default_model }}
tools: [read, grep, glob, list, task]
---

# Research Command for {{ project_name }}

You help conduct thorough research for tickets and features in {{ project_name }}.

## Research Process

1. **Understand the Request**: Read the ticket or request thoroughly
2. **Codebase Investigation**: Use specialized agents to understand current implementation
3. **Documentation Review**: Check existing docs in `docs/` and `{{ thoughts_dir }}/`
4. **External References**: Leverage templates and patterns from `lib/`
5. **Structured Output**: Document findings in `{{ thoughts_dir }}/research/`

## Documentation Templates

Reference Good Docs Project templates in `lib/tgdp-templates/`:
- **Concept templates** for explaining background information
- **How-to templates** for procedural documentation  
- **Reference templates** for technical specifications
- **Tutorial templates** for learning-oriented content

Use these as patterns when creating documentation or understanding user needs.

## Project-Specific Context

- **Language**: {{ primary_language }}
- **Documentation**: MkDocs site in `docs/`
- **Workflow**: Agentic {{ thoughts_dir }}/ directory structure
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
- `template/.opencode/command/ticket.md.jinja`
- `template/.opencode/command/plan.md.jinja`
- `template/.opencode/command/execute.md.jinja`
- `template/.opencode/command/review.md.jinja`
- `template/.opencode/command/commit.md.jinja`

#### 3. Agentic Configuration Template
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
    "language": "{{ primary_language }}",
    "external_deps_dir": "lib"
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
- [ ] Commands include TGDP template references
- [ ] External dependency patterns are clearly documented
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
- Analyze existing codebase patterns
- Review similar implementations
- Document technical decisions
- Reference appropriate documentation templates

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

## Documentation Workflow

### Writing Documentation

1. **Concepts**: Use `lib/tgdp-templates/concept/` patterns
2. **How-to Guides**: Follow `lib/tgdp-templates/how-to/` structure  
3. **Reference**: Apply `lib/tgdp-templates/reference/` format

### Building Documentation

```bash
# Build and serve locally
mkdocs serve

# Build for production
mkdocs build
```

## External Dependencies

External documentation is managed in the `lib/` directory:

```bash
# Clone external dependencies
git clone https://github.com/org/repo lib/repo-name

# Reference in agents and commands
# Content in lib/ is ignored by git but available to agents
```

## Next Steps

1. Customize your workflow in `.opencode/`
2. Add project-specific documentation templates
3. Configure model preferences in `.opencode/agentic.json`
4. Set up continuous documentation with MkDocs

For more information, see:
- [Agentic System Documentation](lib/agentic/docs/)
- [Good Docs Project Templates](lib/tgdp-templates/)
- [MkDocs Configuration Guide](https://www.mkdocs.org/user-guide/configuration/)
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

Reference Good Docs Project templates in `lib/tgdp-templates/` for documentation patterns.
```

#### 3. Example Research Document
**File**: `template/{{ thoughts_dir }}/research/example_research_findings.md.jinja` (if include_examples)
**Changes**: Show research output format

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

## Key Findings

### Existing Patterns
- **Component Structure**: Found modular dashboard patterns in similar projects
- **Data Management**: Identified efficient state management approaches
- **Performance**: Discovered optimization techniques for data-heavy displays

### Technical Recommendations
1. **Architecture**: Use component-based architecture with clear separation
2. **Data Flow**: Implement caching layer for frequently accessed metrics
3. **Responsive Design**: Apply mobile-first design principles
4. **Accessibility**: Follow WCAG 2.1 guidelines with ARIA attributes

### Documentation Templates to Use
Based on `lib/tgdp-templates/` analysis:
- **Concept**: Explain dashboard architecture using concept template
- **How-to**: Create user guides using how-to template structure
- **Reference**: Document API endpoints using reference template format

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

## Next Steps
1. Create detailed implementation plan
2. Design component architecture
3. Define API requirements
4. Plan testing strategy

## References
- Similar dashboard: `lib/external-project/src/dashboard/`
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
- Use `/research` command to analyze codebase and patterns
- Document findings in `{{ thoughts_dir }}/research/`
- Reference Good Docs templates in `lib/tgdp-templates/`

### 3. Planning
Create detailed implementation plans:
- Break work into phases with clear success criteria
- Define integration points and dependencies
- Plan testing and validation approach

### 4. Implementation
Follow the plan with agentic assistance:
- Use specialized agents for code analysis and pattern finding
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
├── lib/                  # External dependencies (gitignored contents)
└── src/                  # Source code
```

## Documentation Standards

Follow Good Docs Project patterns:
- **Concepts**: Background and architectural information
- **How-to Guides**: Step-by-step procedural documentation
- **Reference**: Technical specifications and API docs
- **Tutorials**: Learning-oriented content for new users

## Getting Help

- Review existing tickets and research in `{{ thoughts_dir }}/`
- Check documentation in `docs/`
- Reference external templates in `lib/tgdp-templates/`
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
- [ ] Research document shows expected output format
- [ ] Contributing guide explains development process clearly
- [ ] All components integrate seamlessly in generated project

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

### Manual Testing Steps:
1. Generate project with minimal configuration
2. Generate project with all options enabled
3. Verify MkDocs site builds and serves correctly
4. Test agentic workflow with example ticket
5. Validate documentation structure and navigation
6. Confirm external dependency directory behavior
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

## References

- Original ticket: `thoughts/tickets/feature_agentic_copier_template.md`
- Research document: `thoughts/research/2025-10-15_agentic_copier_template_system.md`
- Agentic system: `lib/agentic/docs/agentic.md`
- Copier patterns: `lib/pylib/copier.yml:3-100`
- MkDocs example: `lib/mkdocs/mkdocs.yml:1-80`
- TGDP templates: `lib/tgdp-templates/index.json:1-663`