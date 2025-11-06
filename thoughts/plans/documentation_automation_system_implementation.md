# Documentation Automation System Implementation Plan

## Overview

Implement a comprehensive documentation automation system that transforms the existing basic documentation commands into a sophisticated five-stage workflow (ticket → research → plan → write → review) with TGDP integration, intelligent agent orchestration, automated content extraction, and semantic cross-referencing capabilities.

## Current State Analysis

### Existing Infrastructure:
- **Five documentation commands** exist in `template/.opencode/command/` but lack full agent integration
- **Codebase agents** in `template/.opencode/agent/` use Kit MCP server with mandatory workflow pattern
- **Thoughts agents** in `template/.opencode/agent/` use standard OpenCode tools for thoughts/ directory analysis
- **Three-phase agent workflow** pattern established in existing commands (research.md, plan.md)
- **Frontmatter metadata system** for workflow state management

### Kit MCP Integration:
- **Codebase agents** (codebase-analyzer, codebase-locator, codebase-pattern-finder) use Kit MCP tools exclusively
- **Mandatory workflow**: open_repository → get_file_tree → extract_symbols (cached!) → search/analyze
- **Available tools**: search_code, grep_code, extract_symbols, find_symbol_usages, get_file_content, deep_research_package
- **Parallel search**: Kit MCP enables efficient parallel codebase analysis
- **External research**: deep_research_package for researching external libraries and frameworks

### Critical Gaps Identified:
- Commands use manual instructions instead of full agent orchestration
- No automated content extraction from notebooks, test code, or comments
- Missing intelligent cross-referencing and semantic relationship detection
- No dynamic TGDP template integration in workflow
- Limited validation and consistency checking capabilities

### Key Discoveries:
- Agent orchestration pattern: Locate → Find Patterns → Analyze (from template/.opencode/command/research.md)
- Kit MCP workflow: All codebase agents must use open_repository, get_file_tree, extract_symbols before analysis
- Frontmatter schema: Established workflow state tracking in command templates
- Documentation-specific agents: Exist in template/.opencode/agent/ but not fully integrated

## Desired End State

A fully functional documentation automation system with:
- **Five enhanced commands** that orchestrate existing agents intelligently
- **Automated content extraction** from Jupyter/Marimo notebooks, test files, and code comments
- **Intelligent cross-referencing** with semantic relationship detection between documentation types
- **Dynamic TGDP template integration** with project-specific customization support
- **Comprehensive validation** ensuring content consistency and template compliance
- **Seamless MkDocs integration** with existing development workflows
- **Kit MCP integration** for efficient codebase analysis

### Verification Criteria:
- Complete five-stage workflow produces high-quality documentation
- Agent orchestration reduces manual research time by 70%+
- Cross-references are semantically accurate and contextually relevant
- Content extraction captures relevant information from all supported sources
- Template integration works for all TGDP documentation types
- Kit MCP agents efficiently analyze codebases with symbol extraction caching

## What We're NOT Doing

- Creating new specialized agents beyond essential content extraction agents
- Multi-repository documentation management (single project scope)
- Real-time collaborative editing features (static workflow focus)
- Automated quality scoring or AI content generation (human oversight maintained)
- Direct MkDocs configuration management (Markdown file generation only)
- Integration with external documentation platforms beyond MkDocs

## Implementation Approach

Transform existing commands through incremental enhancement, starting with agent integration and building toward sophisticated automation. Each phase adds capabilities while maintaining backward compatibility and established workflow patterns.

## Phase 1: Agent Integration & Command Enhancement

### Overview
Transform all five documentation commands to use the established three-phase agent orchestration pattern with Kit MCP integration, replacing manual instructions with intelligent agent coordination.

### Changes Required:

#### 1. doc-research Command Enhancement
**File**: `template/.opencode/command/doc-research.md`
**Changes**: Replace manual research with three-phase agent orchestration using Kit MCP

```markdown
### Step 2: Multi-Source Research (Three-Phase Agent Orchestration)

**Phase 1 - Locate (Parallel Execution):**
- Spawn **codebase-locator** agents to find:
  - Relevant code components for the documentation topic
  - Existing documentation files and patterns
  - Configuration files and API endpoints
  - Test files related to the feature/component
  - **Kit MCP workflow**: Each agent uses open_repository → get_file_tree → extract_symbols → search_code
- Spawn **thoughts-locator** agents to discover:
  - Related tickets and research documents in thoughts/ directory
  - Architectural decisions and design rationale
  - Implementation history and lessons learned
- **WAIT** for all locator agents to complete

**Phase 2 - Find Patterns (Codebase Focus):**
- Use **codebase-pattern-finder** agents based on locator results:
  - Find similar documentation patterns in codebase
  - Locate usage examples and integration patterns
  - Identify testing patterns and examples
  - Discover configuration and setup patterns
  - **Kit MCP workflow**: Leverage cached symbol extraction for faster pattern finding
- **WAIT** for all pattern-finder agents to complete

**Phase 3 - Analyze (Deep Investigation):**
- Spawn **codebase-analyzer** agents for:
  - Component architecture and integration analysis
  - API structure and parameter documentation
  - Error handling and edge case analysis
  - **Kit MCP workflow**: Use extract_symbols and find_symbol_usages for deep analysis
- Spawn **thoughts-analyzer** agents for:
  - Extract key insights from historical decisions in thoughts/
  - Identify lessons learned and best practices
  - Understand context and constraints
- **WAIT** for all analyzer agents to complete

**Phase 4 - External Library Research (if needed):**
- Use **codebase-analyzer** with deep_research_package for:
  - Research external library documentation and patterns
  - Understand third-party framework integration approaches
  - Identify best practices from external library ecosystems
```

#### 2. doc-plan Command Enhancement  
**File**: `template/.opencode/command/doc-plan.md`
**Changes**: Add semantic relationship detection and template intelligence

```markdown
### Step 3: Semantic Relationship Analysis

**Cross-Reference Detection:**
- Analyze research findings to identify relationships with existing documentation
- Use **codebase-locator** with Kit MCP to find related documentation in docs/ directory
- Use **thoughts-locator** to find related concept, tutorial, and reference docs in thoughts/
- Identify linking opportunities between documentation types

**TGDP Template Intelligence:**
- Select appropriate TGDP template based on documentation type (concept, tutorial, how-to, reference, troubleshooting)
- Plan content sections according to TGDP template specifications
- Identify customization points for project-specific needs
- Note: TGDP templates will be embedded in template or obtained via external means

**Relationship Mapping:**
Based on TGDP patterns:
- **Concept → Tutorial**: Identify concepts that need tutorial implementation
- **Tutorial → How-to**: Find tutorials that suggest specific how-to guides
- **How-to → Reference**: Link procedural docs to technical specifications
- **Reference → Troubleshooting**: Connect APIs to common error scenarios
```

#### 3. doc-write Command Enhancement
**File**: `template/.opencode/command/doc-write.md`
**Changes**: Add content extraction and intelligent link generation

```markdown
### Step 2: Content Extraction and Analysis

**Multi-Source Content Gathering:**
- **Test Code Analysis**: Use **codebase-pattern-finder** with Kit MCP to locate relevant test files
  - Extract how-to patterns from integration tests
  - Identify example usage from unit tests
  - Document configuration examples from test setup
  - Kit MCP workflow: extract_symbols from test files for comprehensive analysis
- **Code Comment Mining**: Use **codebase-analyzer** with Kit MCP to extract:
  - Inline documentation and docstrings via extract_symbols
  - Configuration comments and examples
  - TODO items and implementation notes
- **Existing Documentation**: Use **codebase-locator** with Kit MCP to find:
  - Related documentation files in docs/
  - README files and inline documentation
  - Configuration documentation

### Step 3: Intelligent Cross-Reference Generation

**Link Detection and Generation:**
- Scan existing documentation for related content
- Identify cross-reference opportunities based on:
  - Shared keywords and concepts
  - TGDP template relationship patterns
  - Code component relationships discovered via Kit MCP
- Generate contextual links using format: `[link text](../path/to/doc.md)`
- Validate link targets exist and are accessible
```

#### 4. doc-review Command Enhancement
**File**: `template/.opencode/command/doc-review.md`
**Changes**: Add automated validation and consistency checking

```markdown
### Step 2: Automated Content Validation

**Cross-Reference Validation:**
- Verify all internal links are valid and accessible
- Check cross-references are semantically appropriate
- Validate TGDP template compliance (if templates embedded)
- Ensure content consistency across related documents

**Template Compliance Check:**
- Compare document structure against TGDP template requirements
- Verify all mandatory sections are present
- Check content follows template guidelines
- Validate metadata and frontmatter completeness

**Integration Validation:**
- Use **docs-style-checker** agent for style consistency (if available)
- Use **docs-template-analyzer** agent for template compliance (if available)
- Verify examples and code snippets are accurate
- Check documentation integrates properly with MkDocs structure
```

### Success Criteria:

#### Automated Verification:
- [ ] All doc commands execute without errors: `/doc-ticket`, `/doc-research`, `/doc-plan`, `/doc-write`, `/doc-review`
- [ ] Commands successfully spawn and coordinate multiple agents
- [ ] Agent orchestration follows three-phase pattern consistently
- [ ] Kit MCP agents use mandatory workflow (open_repository → get_file_tree → extract_symbols)
- [ ] Generated research documents include agent findings with file:line references

#### Manual Verification:
- [ ] Agent coordination reduces manual research time significantly
- [ ] Research quality improves with comprehensive agent analysis
- [ ] Kit MCP symbol extraction provides comprehensive codebase understanding
- [ ] Planning includes semantic relationship detection
- [ ] Content extraction identifies relevant examples from code and tests
- [ ] Review process catches template compliance issues

---

## Phase 2: Content Extraction System

### Overview
Implement comprehensive content extraction capabilities for Jupyter/Marimo notebooks, test code analysis, and code comment mining with LLM-driven analysis.

### Changes Required:

#### 1. Notebook Analysis Agent
**File**: `template/.opencode/agent/notebook-analyzer.md`
**Changes**: Create specialized agent for notebook content extraction

```markdown
---
mode: subagent
model: anthropic/claude-opus-4-1-20250805
temperature: 0.1
tools: [read, write, bash]
---

# Notebook Content Analyzer

You are a specialized agent for analyzing Jupyter and Marimo notebooks to extract documentation content.

## Core Responsibilities

1. **Notebook Conversion**: Convert .ipynb and .py (Marimo) files to analyzable formats
2. **Content Extraction**: Identify documentation-worthy content from notebooks
3. **Content Categorization**: Classify extracted content by TGDP documentation types
4. **Example Generation**: Transform notebook cells into reusable documentation examples

## Analysis Process

### Step 1: Notebook Conversion
For Jupyter notebooks (.ipynb):
```bash
# Convert to Python for analysis
jupyter nbconvert --to python notebook.ipynb --output temp_analysis.py
```

For Marimo notebooks (.py):
```bash
# Extract cell content and markdown
python -c "import marimo; marimo.export_as_md('notebook.py', 'temp_analysis.md')"
```

### Step 2: Content Analysis
- **Code Cells**: Extract examples, patterns, and usage demonstrations
- **Markdown Cells**: Identify concept explanations and documentation content
- **Output Cells**: Capture example results and visualizations
- **Cell Metadata**: Extract tags, categories, and semantic information

### Step 3: Documentation Type Classification
Based on TGDP patterns:
- **Tutorial Content**: Learning-oriented cells with progressive examples
- **How-to Content**: Task-oriented cells solving specific problems  
- **Concept Content**: Explanatory markdown with background information
- **Reference Content**: API usage examples and parameter documentation

### Step 4: Content Extraction Output
Generate structured findings:
```markdown
## Notebook Analysis: [filename]

### Tutorial Content Identified:
- Cell [X]: [description] - Suitable for tutorial on [topic]
- Cell [Y]: [description] - Example sequence for [process]

### How-to Content Identified:  
- Cell [X]: [description] - Procedure for [task]
- Cell [Y]: [description] - Solution for [problem]

### Concept Content Identified:
- Cell [X]: [description] - Explains [concept]
- Cell [Y]: [description] - Background on [topic]

### Code Examples Extracted:
```python
# Example from Cell [X]: [description]
[extracted code]
```

### Recommended Documentation:
1. Create tutorial: "[title]" using cells [X, Y, Z]
2. Create how-to: "[title]" using cell [X]
3. Create concept: "[title]" using cells [Y, Z]
```
```

#### 2. Test Code Analysis Enhancement
**File**: `template/.opencode/agent/test-analyzer.md`
**Changes**: Create agent for extracting how-to guides from test code

```markdown
---
mode: subagent
model: anthropic/claude-opus-4-1-20250805
temperature: 0.1
tools: [read, grep, glob, list]
---

# Test Code Documentation Analyzer

You analyze test files to extract how-to guide patterns and usage examples.

## Analysis Focus

### Test Types to Analyze:
- **Integration Tests**: End-to-end usage patterns
- **Example Tests**: Demonstration of features and APIs
- **Configuration Tests**: Setup and configuration examples
- **Error Handling Tests**: Troubleshooting patterns

### Extraction Patterns:
1. **Setup Procedures**: Test setup code → Installation/configuration guides
2. **Usage Examples**: Test assertions → API usage patterns
3. **Error Scenarios**: Test failure cases → Troubleshooting guides
4. **Configuration Examples**: Test config → Configuration documentation

## Analysis Process

### Step 1: Test File Discovery
Use standard OpenCode tools to find test files:
- Use glob to find patterns like "*test*.py", "*_test.py", "test_*.py"
- Use glob for JavaScript/TypeScript: "*.test.js", "*.spec.ts"

### Step 2: Content Analysis
For each test file:
- **Setup Analysis**: Extract setup, configuration, and initialization patterns
- **Usage Patterns**: Identify how components are used and configured
- **Error Cases**: Document error conditions and expected behaviors
- **Example Data**: Extract sample inputs, outputs, and configurations

### Step 3: How-to Guide Extraction
Generate structured findings:
```markdown
## Test Analysis: [test_file]

### How-to Patterns Identified:

#### "[Title]" - How to [specific task]
**Source**: [test_file]:[line_range]
**Test Pattern**: [test_name]
**Procedure**:
1. [Step 1 extracted from test setup]
2. [Step 2 extracted from test execution]
3. [Step 3 extracted from test assertion]

**Code Example**:
```[language]
[extracted and cleaned test code]
```

**Expected Result**: [from test assertions]
**Error Cases**: [from test failure scenarios]

#### Configuration Example: "[title]"
**Source**: [test_file]:[line_range]
**Configuration**:
```[format]
[extracted configuration]
```
**Usage Context**: [when/why this configuration is used]
```
```

#### 3. Content Extraction Integration
**File**: `template/.opencode/command/doc-research.md`
**Changes**: Add content extraction phase to research workflow

```markdown
### Step 5: Automated Content Extraction

**Notebook Analysis (if notebooks present):**
- Use **notebook-analyzer** agent to process:
  - Jupyter notebooks (.ipynb files) in project
  - Marimo notebooks (.py files with marimo structure)
  - Extract tutorial, how-to, concept, and reference content
  - Identify reusable code examples and explanations

**Test Code Analysis:**
- Use **test-analyzer** agent to extract:
  - How-to patterns from integration tests
  - Configuration examples from test setup
  - Usage patterns from unit tests
  - Error handling patterns from failure tests

**Code Comment Mining:**
- Use **codebase-analyzer** with Kit MCP focus on:
  - Docstring extraction via extract_symbols
  - Inline comment analysis for implementation notes
  - TODO and FIXME items for future documentation needs
  - Configuration comments and examples

**Content Synthesis:**
Combine extracted content with research findings:
- Map notebook content to TGDP documentation types
- Identify how-to guides from test patterns
- Extract concept explanations from comments and docstrings
- Generate comprehensive content inventory for documentation planning
```

### Success Criteria:

#### Automated Verification:
- [ ] Notebook analyzer successfully processes both Jupyter and Marimo formats
- [ ] Test analyzer extracts meaningful how-to patterns from test files
- [ ] Content extraction agents integrate with research command workflow
- [ ] Extracted content includes proper source attribution with file:line references

#### Manual Verification:
- [ ] Notebook content extraction captures relevant tutorial and concept material
- [ ] Test code analysis produces usable how-to guide patterns
- [ ] Code comment mining identifies valuable documentation content via Kit MCP
- [ ] Content categorization aligns with TGDP documentation types
- [ ] Extracted examples are practical and reusable

---

## Phase 3: Cross-Referencing & Intelligence

### Overview
Implement automated cross-reference detection in existing documentation, semantic relationship suggestions based on TGDP patterns, and intelligent link generation within document content.

### Changes Required:

#### 1. Cross-Reference Detection Agent
**File**: `template/.opencode/agent/cross-reference-analyzer.md`
**Changes**: Create agent for intelligent cross-reference detection

```markdown
---
mode: subagent
model: anthropic/claude-opus-4-1-20250805
temperature: 0.1
tools: [read, grep, glob, list]
---

# Cross-Reference & Relationship Analyzer

You analyze existing documentation to identify cross-reference opportunities and semantic relationships between different documentation types.

## Analysis Responsibilities

1. **Existing Documentation Scan**: Find all documentation in docs/ directory
2. **Relationship Detection**: Identify semantic connections between documents
3. **Cross-Reference Opportunities**: Suggest linking opportunities
4. **TGDP Pattern Matching**: Apply TGDP relationship patterns for suggestions

## Analysis Process

### Step 1: Documentation Discovery
Use standard OpenCode tools to find documentation:
- Use glob to find "docs/**/*.md" and "docs/**/*.rst"
- Use glob to find README files throughout project

### Step 2: Content Analysis and Categorization
For each document:
- **Content Type Detection**: Classify as concept, tutorial, how-to, reference, or troubleshooting
- **Topic Extraction**: Identify main topics, keywords, and concepts covered
- **Cross-Reference Scan**: Find existing links and references
- **Missing Link Detection**: Identify where cross-references should exist

### Step 3: Semantic Relationship Detection
Based on TGDP patterns:
- **Concept → Tutorial**: Concepts that need hands-on learning examples
- **Tutorial → How-to**: Tutorials that reference specific procedures
- **How-to → Reference**: Procedures that reference technical specifications
- **Reference → Troubleshooting**: APIs that have common error scenarios
- **Bidirectional Links**: Related content that should cross-reference

### Step 4: Link Generation Analysis
```markdown
## Cross-Reference Analysis Report

### Document Inventory:
- **Concepts**: [list with topics covered]
- **Tutorials**: [list with learning objectives]  
- **How-to Guides**: [list with procedures covered]
- **Reference**: [list with technical specifications]
- **Troubleshooting**: [list with problems addressed]

### Relationship Opportunities:

#### Concept → Tutorial Links:
- "[Concept Title]" in `docs/concepts/[file].md` should link to:
  - Tutorial: "[Tutorial Title]" in `docs/tutorials/[file].md`
  - Rationale: [why this link makes sense]
  - Suggested link text: "[suggested text]"

#### Tutorial → How-to Links:
- "[Tutorial Title]" should reference:
  - How-to: "[How-to Title]" for [specific procedure]
  - Link placement: [where in tutorial to add link]

#### Missing Cross-References:
- **Bidirectional**: [Doc A] and [Doc B] should cross-reference because [reason]
- **Parent-Child**: [Parent doc] should link to [Child doc] for [specific section]
- **Sibling**: [Doc A] and [Doc B] cover related topics and should reference each other

### Recommended Link Additions:
```markdown
<!-- Add to [source_file].md at [location] -->
For more information, see [link text](../path/to/target.md).

<!-- Add to [target_file].md at [location] -->  
This concept is demonstrated in [link text](../path/to/source.md).
```
```
```

#### 2. Intelligent Link Generation
**File**: `template/.opencode/command/doc-write.md`
**Changes**: Add intelligent cross-reference generation to write workflow

```markdown
### Step 4: Intelligent Cross-Reference Generation

**Relationship Analysis:**
- Use **cross-reference-analyzer** agent to:
  - Scan existing documentation in docs/ directory
  - Identify relationship opportunities with current document
  - Find semantic connections based on content and TGDP patterns
  - Suggest bidirectional linking opportunities

**Link Generation Process:**
1. **Content Context Analysis**: Analyze current document content for link opportunities
2. **Target Document Discovery**: Find relevant existing documentation to reference
3. **Link Placement Strategy**: Determine optimal placement for maximum user value
4. **Link Text Generation**: Create contextual, descriptive link text

**Cross-Reference Types:**
- **Prerequisite Links**: Link to concepts needed before current content
- **Next Steps Links**: Link to logical follow-up content (tutorials → how-to)
- **Reference Links**: Link to technical specifications and API documentation
- **Related Content**: Link to related concepts and alternative approaches
- **Troubleshooting Links**: Link to common problems and solutions

**Link Format Standards:**
```markdown
<!-- Internal documentation links -->
For background information, see [Concept Name](../concepts/concept-name.md).

<!-- Specific sections -->
Follow the [Installation Guide](../how-to/installation.md#advanced-setup) for details.

<!-- Cross-type references -->
This procedure is demonstrated in [Tutorial: Getting Started](../tutorials/getting-started.md).

<!-- Bidirectional references -->
> **Related**: See also [Related Concept](../concepts/related-concept.md) for alternative approaches.
```
```

#### 3. Semantic Relationship Validation
**File**: `template/.opencode/command/doc-review.md`
**Changes**: Add semantic relationship validation to review process

```markdown
### Step 3: Cross-Reference and Relationship Validation

**Link Validation:**
- Use **cross-reference-analyzer** agent to verify:
  - All internal links resolve to valid targets
  - Link text accurately describes target content
  - Links are contextually appropriate and helpful
  - No circular reference patterns exist

**Semantic Relationship Check:**
- **TGDP Pattern Compliance**: Verify relationships follow TGDP guidelines
  - Concepts properly link to tutorials and how-to guides
  - Tutorials reference prerequisite concepts and follow-up procedures
  - How-to guides link to relevant reference documentation
  - Reference docs connect to troubleshooting guides
- **Content Consistency**: Check linked content is consistent and current
- **User Journey Validation**: Verify links support logical user navigation paths

**Relationship Suggestions:**
Based on analysis, suggest additional cross-references:
```markdown
## Cross-Reference Review Results

### Validated Links:
- ✅ [Link text](path/to/doc.md) - Accurate and contextually appropriate
- ✅ [Link text](path/to/doc.md) - Follows TGDP relationship patterns

### Issues Found:
- ❌ [Link text](path/to/doc.md) - Target content has changed, update link text
- ⚠️  [Link text](path/to/doc.md) - Link placement could be improved

### Suggested Additional Links:
- Add link to [Target Doc](path) in section [Section Name] because [rationale]
- Create bidirectional link between current doc and [Related Doc] for [reason]

### Missing Relationships:
- Consider creating tutorial content for concept covered in [section]
- Add troubleshooting guide for common issues with [topic]
```
```

### Success Criteria:

#### Automated Verification:
- [ ] Cross-reference analyzer successfully scans all documentation in docs/
- [ ] Relationship detection identifies semantically appropriate connections
- [ ] Link generation produces valid markdown links with correct relative paths
- [ ] Validation catches broken links and inappropriate relationships

#### Manual Verification:
- [ ] Cross-references enhance user navigation and understanding
- [ ] Suggested relationships align with TGDP best practices
- [ ] Link placement feels natural and contextually appropriate
- [ ] Bidirectional linking creates coherent documentation ecosystem
- [ ] Review process effectively validates semantic appropriateness

---

## Phase 4: TGDP Template Integration

### Overview
Integrate TGDP templates into the template system, create template selection and customization logic, integrate template-driven content generation, and add template compliance validation.

### Changes Required:

#### 1. TGDP Template Integration Strategy
**File**: `template/.opencode/command/doc-ticket.md`
**Changes**: Add template selection during documentation ticket creation

```markdown
### Step 2: TGDP Template Selection

**Template Type Selection:**
Prompt user to select documentation type:
- **Concept**: Explanatory documentation about understanding
- **Tutorial**: Learning-oriented hands-on guides
- **How-to**: Task-oriented procedural guides
- **Reference**: Technical specifications and API documentation
- **Troubleshooting**: Problem-solving and debugging guides

**Template Structure Setup:**
Based on selected type, create ticket with:
1. **Frontmatter**: Document type, audience, priority
2. **Template Guidelines**: Reference to TGDP best practices for this type
3. **Required Sections**: List of mandatory sections per template type
4. **Optional Sections**: Suggested additional sections

**Template Location Strategy:**
- TGDP templates can be embedded in template during copier instantiation
- Alternatively, reference external TGDP repository for template structures
- Store template metadata in ticket frontmatter for later reference
```

#### 2. Template Intelligence Agent
**File**: `template/.opencode/agent/template-selector.md`
**Changes**: Create agent for intelligent template selection and customization

```markdown
---
mode: subagent
model: anthropic/claude-opus-4-1-20250805
temperature: 0.1
tools: [read, list, grep]
---

# TGDP Template Selector and Customization Agent

You help select appropriate TGDP templates and identify customization opportunities based on project context and documentation requirements.

## Template Analysis Process

### Step 1: Requirement Analysis
Based on documentation ticket:
- **Documentation Type**: Match primary type (concept, tutorial, how-to, reference, troubleshooting)
- **Audience**: Consider target audience complexity and background
- **Content Scope**: Evaluate content depth and technical level
- **Integration Needs**: Assess how document fits into existing documentation

### Step 2: Template Selection
```markdown
## Template Selection Analysis

### Recommended Template: [template-name]
**Template Type**: [concept|tutorial|how-to|reference|troubleshooting]
**Selection Rationale**: [why this template fits the requirements]

### Template Structure Guidelines:
Based on TGDP best practices for [type]:

**Mandatory Sections**:
1. [Section name] - [Purpose]
2. [Section name] - [Purpose]

**Optional Sections**:
1. [Section name] - [When to include]
2. [Section name] - [When to include]

**Writing Guidelines**:
- [Guideline 1]
- [Guideline 2]
- [Guideline 3]

### Customization Opportunities:
1. **Section Modifications**: [specific sections that could be adapted]
2. **Project-Specific Additions**: [content areas that need project context]
3. **Style Adaptations**: [voice, tone, or format adjustments needed]
4. **Integration Customizations**: [how to better integrate with existing docs]
```

### Step 3: Template Compliance Planning
```markdown
## Template Compliance Requirements

### Mandatory Elements:
- [ ] [Element 1] - Required for TGDP compliance
- [ ] [Element 2] - Required for TGDP compliance

### Optional Elements:
- [ ] [Element 1] - Recommended for this context
- [ ] [Element 2] - May be omitted if not relevant

### Content Guidelines:
- **Voice**: [Active/passive, formal/informal]
- **Audience Level**: [Beginner/intermediate/advanced]
- **Code Examples**: [Required/optional, format guidelines]
- **Cross-References**: [Expected relationship patterns]
```
```

#### 3. Template-Driven Content Generation
**File**: `template/.opencode/command/doc-write.md`
**Changes**: Integrate template-driven content generation

```markdown
### Step 1: Template Loading and Analysis

**Template Selection:**
- Use **template-selector** agent to choose appropriate template structure
- Load TGDP template guidelines for selected type
- Review template requirements for mandatory and optional sections
- Analyze template structure for content organization

**Template Structure Understanding:**
Review TGDP best practices for selected template type:
- Required sections and their purpose
- Optional sections and when to include them
- Writing style guidelines (voice, tone, audience)
- Cross-reference patterns for this template type

### Step 2: Template-Driven Content Structure

**Section Generation:**
Follow TGDP template structure:
1. **Required Sections**: Generate all mandatory sections per template type
2. **Content Organization**: Structure content according to TGDP guidelines
3. **Project Context**: Add project-specific content where appropriate
4. **Cross-References**: Insert intelligent cross-references based on template patterns

**Content Assembly Process:**
```markdown
# [Document Title]
# Template Type: [concept|tutorial|how-to|reference|troubleshooting]

[Follow TGDP structure with research content filled in]

## Section 1: [From TGDP Template]
[Content based on research findings and template guidelines]

## Section 2: [From TGDP Template]  
[Content with project-specific context added]

## Cross-References: [Generated based on TGDP relationship patterns]
- [Link to prerequisite content as specified in TGDP guidelines]
- [Link to follow-up content following TGDP relationship patterns]
```

### Step 3: Template Compliance Verification

**Structure Compliance:**
- Verify all mandatory sections from TGDP template are present
- Check section ordering follows template guidelines
- Validate content depth meets template requirements
- Ensure style follows project voice while meeting TGDP standards

**Content Quality Check:**
- **TGDP Guideline Compliance**: Content follows TGDP best practices
- **Audience Appropriateness**: Content matches target audience level
- **Example Quality**: Code examples follow TGDP standards
- **Cross-Reference Patterns**: Links follow TGDP relationship guidelines
```

#### 4. Template Compliance Validation
**File**: `template/.opencode/command/doc-review.md`
**Changes**: Add comprehensive template compliance checking

```markdown
### Step 4: TGDP Template Compliance Validation

**Template Verification:**
- Use **docs-template-analyzer** agent (if available) to verify compliance
- Compare document structure against TGDP template requirements
- Check all mandatory sections are present
- Validate content quality meets TGDP standards

**Compliance Checklist Generation:**
```markdown
## Template Compliance Review: [Template Type]

### Template Type Used: [concept|tutorial|how-to|reference|troubleshooting]

### Structure Compliance:
- [ ] All mandatory sections present: [list sections]
- [ ] Section ordering follows TGDP guidelines: [verify order]
- [ ] Optional sections appropriately included/excluded: [rationale]
- [ ] Content depth appropriate for template type: [assessment]

### Content Quality:
- [ ] Writing style follows TGDP guidelines
- [ ] Technical accuracy appropriate for audience
- [ ] Examples and code snippets follow TGDP patterns
- [ ] Cross-references follow TGDP relationship guidelines

### TGDP-Specific Requirements:
[Check requirements specific to this template type]

### Issues Found:
- ❌ [Issue description] - [Resolution needed]
- ⚠️  [Warning description] - [Suggestion for improvement]

### Overall Compliance: [Pass/Needs Revision/Fail]
```

**Customization Validation:**
If project-specific customizations applied:
- Verify customizations add project value without compromising TGDP principles
- Check custom additions integrate well with project documentation ecosystem
- Validate modified structure still supports appropriate cross-referencing patterns
```

### Success Criteria:

#### Automated Verification:
- [ ] Template selector correctly identifies appropriate templates for different doc types
- [ ] Template-driven content generation produces structurally compliant documents
- [ ] Compliance validation accurately checks template adherence
- [ ] TGDP template integration works for all documentation types

#### Manual Verification:
- [ ] Template selection recommendations are contextually appropriate
- [ ] Generated content follows TGDP best practices and guidelines
- [ ] Template customizations maintain TGDP compliance while adding project value
- [ ] Compliance validation catches template structure and content issues
- [ ] Documentation ecosystem maintains coherent style across all template types

---

## Phase 5: Validation & Polish

### Overview
Implement comprehensive testing of the full workflow, validate integration with MkDocs output, optimize performance and error handling, and create documentation and examples.

### Changes Required:

#### 1. End-to-End Workflow Validation
**File**: `template/.opencode/command/doc-validate.md`
**Changes**: Create comprehensive validation command

```markdown
---
description: Validates the complete documentation automation workflow and system integrity
---

# Documentation System Validation

You validate the complete documentation automation system to ensure all components work together seamlessly.

## Validation Process

### Step 1: System Component Check

**Agent Availability:**
Check that all required agents are present and properly configured:
- template/.opencode/agent/codebase-analyzer.md ✓
- template/.opencode/agent/codebase-locator.md ✓  
- template/.opencode/agent/codebase-pattern-finder.md ✓
- template/.opencode/agent/thoughts-analyzer.md ✓
- template/.opencode/agent/thoughts-locator.md ✓
- template/.opencode/agent/notebook-analyzer.md ✓ (if implemented)
- template/.opencode/agent/test-analyzer.md ✓ (if implemented)
- template/.opencode/agent/cross-reference-analyzer.md ✓ (if implemented)
- template/.opencode/agent/template-selector.md ✓ (if implemented)

**Kit MCP Integration:**
Verify codebase agents use Kit MCP properly:
- [ ] Agents have Kit MCP server configured
- [ ] Mandatory workflow (open_repository → get_file_tree → extract_symbols) is documented
- [ ] Agents use appropriate Kit MCP tools (search_code, grep_code, etc.)

**Command Availability:**
Verify all documentation commands are functional:
- template/.opencode/command/doc-ticket.md ✓
- template/.opencode/command/doc-research.md ✓
- template/.opencode/command/doc-plan.md ✓
- template/.opencode/command/doc-write.md ✓
- template/.opencode/command/doc-review.md ✓

**Template System:**
Verify TGDP template integration strategy:
- [ ] Template selection logic implemented in doc-ticket
- [ ] TGDP guidelines accessible (embedded or external)
- [ ] Template metadata tracked in ticket frontmatter

### Step 2: Workflow Integration Test

**Full Workflow Simulation:**
1. **Create Test Ticket**: Generate sample documentation ticket
2. **Run Research**: Execute doc-research with agent orchestration
3. **Generate Plan**: Create documentation plan with cross-reference analysis
4. **Write Content**: Generate content with template compliance
5. **Review Results**: Validate output with all checks

**Validation Criteria:**
```markdown
## Workflow Validation Results

### Ticket Creation (doc-ticket):
- [ ] Command executes without errors
- [ ] Ticket created with proper frontmatter
- [ ] Template selection prompts function correctly
- [ ] TGDP template type properly recorded

### Research Phase (doc-research):
- [ ] Three-phase agent orchestration executes properly
- [ ] Kit MCP codebase agents find relevant information
- [ ] Codebase agents use mandatory workflow (open_repository → extract_symbols)
- [ ] Thoughts agents extract historical context from thoughts/
- [ ] Content extraction agents process notebooks/tests (if present)
- [ ] Research document generated with comprehensive findings

### Planning Phase (doc-plan):  
- [ ] Semantic relationship analysis identifies cross-references
- [ ] Template intelligence selects appropriate TGDP template
- [ ] Plan includes content structure based on template
- [ ] Cross-reference opportunities identified and planned

### Writing Phase (doc-write):
- [ ] Template-driven content generation works
- [ ] Content extraction integrates into writing
- [ ] Intelligent cross-reference generation functions
- [ ] Document structure follows template compliance

### Review Phase (doc-review):
- [ ] Template compliance validation works
- [ ] Cross-reference validation checks links
- [ ] Content quality assessment functions
- [ ] Integration with MkDocs structure verified
```

### Step 3: Performance and Error Handling

**Performance Benchmarks:**
- Agent orchestration completes within acceptable timeframes
- Kit MCP symbol extraction caching improves performance
- Content extraction processes files without memory issues
- Cross-reference analysis scales with documentation size
- Template processing handles all TGDP template types

**Error Handling Verification:**
```markdown
## Error Handling Test Results

### Missing Dependencies:
- [ ] Graceful handling when TGDP templates unavailable
- [ ] Clear error messages for missing template information
- [ ] Fallback behavior when agents unavailable

### Invalid Input Handling:
- [ ] Validation of ticket format and required fields
- [ ] Handling of malformed notebooks or test files
- [ ] Graceful degradation when content extraction fails

### Agent Coordination Issues:
- [ ] Timeout handling for slow agent responses
- [ ] Error aggregation when multiple agents fail
- [ ] Recovery strategies for partial agent failures
- [ ] Kit MCP connection error handling
```
```

#### 2. MkDocs Integration Validation
**File**: `template/.opencode/command/doc-mkdocs-test.md`
**Changes**: Create MkDocs integration testing command

```markdown
---
description: Tests integration between documentation automation system and MkDocs build process
---

# MkDocs Integration Validation

You validate that documentation generated by the automation system integrates seamlessly with MkDocs.

## Integration Test Process

### Step 1: Documentation Generation Test

**Generate Sample Documentation:**
Use the full workflow to create test documentation:
1. Create ticket: `/doc-ticket "Test MkDocs Integration"`
2. Run research: `/doc-research thoughts/docs-tickets/test_mkdocs_integration.md`
3. Generate plan: `/doc-plan thoughts/docs-research/[research_file].md`
4. Write content: `/doc-write thoughts/docs-plans/[plan_file].md`

### Step 2: MkDocs Build Validation

**Build Process Testing:**
```bash
# Test MkDocs build with generated content
mkdocs build --strict

# Verify build artifacts
ls site/
- index.html ✓
- concepts/ ✓
- how-to/ ✓
- reference/ ✓
- about/ ✓
```

**Navigation Structure:**
```bash
# Verify navigation structure is correct
cat mkdocs.yml | grep -A 20 "nav:"

# Check generated content appears in navigation
mkdocs serve --dev-addr 127.0.0.1:8001 &
curl -s http://127.0.0.1:8001/ | grep "navigation"
```

### Step 3: Cross-Reference Validation in MkDocs

**Link Resolution Testing:**
Verify internal links resolve correctly in built site:
- Check markdown links convert to HTML properly
- Validate cross-references work in served site
- Test navigation between related documents

**Integration Quality Check:**
```markdown
## MkDocs Integration Results

### Build Process:
- [ ] Documentation builds without errors or warnings
- [ ] All generated markdown files processed correctly
- [ ] Cross-references resolve to valid HTML links
- [ ] Navigation structure reflects content organization

### Content Quality:
- [ ] TGDP template formatting renders correctly
- [ ] Code examples display with proper syntax highlighting
- [ ] Cross-references display as clickable links
- [ ] Search functionality includes generated content

### Performance:
- [ ] Build time acceptable with generated content volume
- [ ] Site loading performance meets standards
- [ ] Search index builds efficiently
- [ ] Hot reload works during development
```
```

#### 3. Performance Optimization
**File**: `template/.opencode/agent/performance-optimizer.md`
**Changes**: Create agent for system performance optimization

```markdown
---
mode: subagent
model: anthropic/claude-opus-4-1-20250805
temperature: 0.1
tools: [bash, read, list]
---

# Documentation System Performance Optimizer

You analyze and optimize the performance of the documentation automation system.

## Performance Analysis Areas

### Agent Orchestration Performance:
- **Parallel Execution**: Verify agents run in parallel within phases
- **Phase Transition**: Minimize delay between orchestration phases
- **Resource Usage**: Monitor memory and CPU usage during agent execution
- **Timeout Management**: Ensure appropriate timeouts for different agent types
- **Kit MCP Caching**: Verify symbol extraction caching improves performance

### Content Extraction Performance:
- **Notebook Processing**: Optimize conversion and analysis of large notebooks
- **Test File Analysis**: Efficient processing of large test suites
- **Content Caching**: Cache extracted content to avoid reprocessing
- **Incremental Processing**: Only process changed files when possible

### Cross-Reference Performance:
- **Documentation Scanning**: Optimize scanning of large documentation sets
- **Link Generation**: Efficient cross-reference calculation algorithms
- **Relationship Caching**: Cache semantic relationships between documents
- **Validation Performance**: Fast link validation without blocking workflow

## Optimization Implementation

### Step 1: Performance Profiling
```bash
# Profile agent execution times
time /doc-research [ticket_file]

# Monitor resource usage during content extraction
/usr/bin/time -v [content_extraction_command]

# Profile cross-reference analysis
time [cross_reference_command]
```

### Step 2: Bottleneck Identification
```markdown
## Performance Analysis Results

### Agent Orchestration Timing:
- Phase 1 (Locate): [X] seconds - [assessment]
- Phase 2 (Find Patterns): [X] seconds - [assessment]  
- Phase 3 (Analyze): [X] seconds - [assessment]
- Kit MCP overhead: [X] seconds - [caching effectiveness]
- Total orchestration: [X] seconds

### Content Processing Timing:
- Notebook analysis: [X] seconds per notebook
- Test file analysis: [X] seconds per test file
- Cross-reference scan: [X] seconds for [N] documents

### Optimization Opportunities:
1. [Specific bottleneck] - [suggested optimization]
2. [Performance issue] - [improvement strategy]
3. [Resource constraint] - [mitigation approach]
```

### Step 3: Optimization Recommendations
```markdown
## Performance Optimization Plan

### Immediate Improvements:
1. **Parallel Processing**: [specific parallelization opportunities]
2. **Caching Strategy**: [content that should be cached, Kit MCP symbol caching]
3. **Resource Management**: [memory/CPU optimization approaches]

### Medium-term Optimizations:
1. **Incremental Processing**: [strategy for processing only changed content]
2. **Content Indexing**: [approach for faster content lookup]
3. **Agent Optimization**: [agent-specific performance improvements]

### Long-term Considerations:
1. **Scalability Planning**: [approaches for handling larger documentation sets]
2. **Resource Scaling**: [strategies for higher-resource environments]
3. **Kit MCP Optimization**: [maximizing benefit from symbol extraction caching]
```
```

#### 4. Comprehensive Documentation
**File**: `template/docs/DOC-ARCH.md`
**Changes**: Create architecture documentation for the template's documentation system

```markdown
# Documentation Automation System Architecture

## System Overview

The documentation automation system provides a five-stage workflow (ticket → research → plan → write → review) with intelligent agent orchestration, automated content extraction, and TGDP template integration.

## Architecture Components

### Command Layer
Located in `template/.opencode/command/`:
- **doc-ticket**: Creates structured documentation tickets with TGDP template selection
- **doc-research**: Orchestrates three-phase agent research with content extraction
- **doc-plan**: Generates plans with semantic relationship analysis and template intelligence
- **doc-write**: Creates content using template-driven generation with intelligent cross-referencing
- **doc-review**: Validates template compliance, cross-references, and content quality

### Agent Layer
Located in `template/.opencode/agent/`:

**Codebase Agents (Kit MCP Integration):**
- **codebase-analyzer**: Deep code analysis using Kit MCP tools
- **codebase-locator**: Find relevant code components via Kit MCP search
- **codebase-pattern-finder**: Identify patterns using Kit MCP symbol extraction
- **Mandatory workflow**: open_repository → get_file_tree → extract_symbols (cached!) → analyze
- **Kit MCP tools**: search_code, grep_code, extract_symbols, find_symbol_usages, get_file_content, deep_research_package

**Thoughts Agents (Standard Tools):**
- **thoughts-analyzer**: Analyze historical decisions and research in thoughts/
- **thoughts-locator**: Find relevant tickets and plans in thoughts/
- **Standard tools**: read, grep, glob, list

**Content Extraction (Optional):**
- **notebook-analyzer**: Extract content from Jupyter/Marimo notebooks
- **test-analyzer**: Extract how-to patterns from test code

**Intelligence Agents (Optional):**
- **cross-reference-analyzer**: Detect cross-reference opportunities
- **template-selector**: Intelligent TGDP template selection

### Template System
- **TGDP Integration**: Template guidelines embedded or externally referenced
- **Template Types**: Concept, tutorial, how-to, reference, troubleshooting
- **Customization Support**: Project-specific adaptations of TGDP templates
- **Compliance Validation**: Automated checking against template requirements

### Content Extraction System (Optional)
- **Notebook Processing**: Jupyter (.ipynb) and Marimo (.py) analysis
- **Test Code Mining**: How-to pattern extraction from test files
- **Code Comment Extraction**: Docstring and inline comment analysis via Kit MCP
- **Cross-Source Integration**: Unified content inventory from multiple sources

### Cross-Referencing Intelligence (Optional)
- **Semantic Analysis**: TGDP pattern-based relationship detection
- **Link Generation**: Contextual cross-reference creation
- **Validation**: Automated link checking and appropriateness verification
- **Ecosystem Integration**: Bidirectional linking for documentation coherence

## Data Flow

1. **Ticket Creation** → TGDP template type selection and requirement specification
2. **Research Phase** → Three-phase agent orchestration with Kit MCP integration
3. **Planning Phase** → Semantic analysis and template-driven structure planning
4. **Writing Phase** → Template-compliant content generation with cross-referencing
5. **Review Phase** → Multi-layer validation including template compliance

## Kit MCP Integration

### Workflow Pattern
All codebase agents must follow this pattern:
1. **open_repository**: Initialize repository access
2. **get_file_tree**: Understand project structure
3. **extract_symbols**: Extract and cache all code symbols
4. **search/analyze**: Perform searches and analysis using cached symbols

### Performance Benefits
- **Symbol Caching**: extract_symbols results are cached for fast subsequent queries
- **Parallel Search**: Multiple Kit MCP agents can search efficiently in parallel
- **Deep Research**: deep_research_package enables research of external libraries

### Tools Available
- **search_code**: Semantic code search using cached symbols
- **grep_code**: Pattern-based code search
- **extract_symbols**: Extract all symbols from codebase (cached)
- **find_symbol_usages**: Find where symbols are used
- **get_file_content**: Retrieve file contents
- **deep_research_package**: Research external library documentation

## Integration Points

### MkDocs Integration
- Generated markdown files integrate seamlessly with MkDocs build process
- Cross-references resolve correctly in built documentation site
- Template formatting renders appropriately in HTML output
- Search integration includes all generated content

### External Dependencies
- **TGDP Templates**: Guidelines embedded in template or referenced externally
- **Kit MCP Server**: Required for codebase agent functionality
- **Agent Coordination**: Leverages OpenCode's agent orchestration infrastructure
- **Content Sources**: Processes notebooks, tests, code, and existing documentation

## Configuration

### Template Configuration
```yaml
# Example frontmatter for documentation tickets
---
type: [concept|tutorial|how-to|reference|troubleshooting]
template_type: concept
audience: [developer|end-user|administrator]
priority: [high|medium|low]
---
```

### Kit MCP Configuration
Kit MCP server must be configured for codebase agents:
```json
{
  "mcpServers": {
    "kit": {
      "command": "npx",
      "args": ["-y", "@kitxai/mcp"]
    }
  }
}
```

## Performance Characteristics

### Scalability
- **Agent Orchestration**: Parallel execution within phases supports large codebases
- **Kit MCP Caching**: Symbol extraction caching dramatically improves performance
- **Content Extraction**: Incremental processing for changed files only
- **Cross-Reference Analysis**: Efficient algorithms scale with documentation volume

### Resource Requirements
- **Memory**: Moderate requirements for content extraction and Kit MCP caching
- **CPU**: Parallel agent execution benefits from multi-core systems
- **Storage**: Template resources and symbol caching require disk space
- **Network**: Kit MCP may require network access for deep_research_package

## Error Handling and Recovery

### Graceful Degradation
- **Missing Templates**: Fallback to basic documentation structure
- **Agent Failures**: Continue workflow with available agents
- **Kit MCP Issues**: Clear error messages for connection problems
- **Content Extraction Issues**: Skip problematic files with error reporting
- **Cross-Reference Problems**: Generate content without cross-references if needed

### Validation and Quality Assurance
- **Template Compliance**: Automated checking with human review framework
- **Link Validation**: Comprehensive cross-reference verification
- **Content Quality**: Multi-layer review process with clear success criteria
- **Integration Testing**: Full workflow validation with MkDocs build verification
```

### Success Criteria:

#### Automated Verification:
- [ ] Full workflow validation passes for all documentation types
- [ ] MkDocs builds successfully with all generated content
- [ ] Performance benchmarks meet acceptable standards
- [ ] Kit MCP integration works correctly with symbol caching
- [ ] Error handling gracefully manages all failure scenarios
- [ ] Integration tests pass for all system components

#### Manual Verification:
- [ ] End-to-end workflow produces publication-ready documentation
- [ ] Generated documentation meets TGDP quality standards
- [ ] Cross-references enhance user experience and navigation
- [ ] Template compliance ensures consistent documentation quality
- [ ] System performance is acceptable for typical documentation projects
- [ ] Error messages and recovery processes are user-friendly
- [ ] Kit MCP agents efficiently leverage symbol extraction caching

## Testing Strategy

### Unit Tests:
- Template selection logic with various project contexts
- Content extraction accuracy for different notebook and test formats
- Cross-reference detection algorithms with sample documentation sets
- TGDP template compliance validation with known template variations
- Kit MCP agent workflow compliance

### Integration Tests:
- Complete five-stage workflow with realistic documentation projects
- Agent orchestration with Kit MCP under various conditions
- MkDocs build process with generated content at scale
- Template selection and compliance checking workflows
- Symbol extraction caching effectiveness

### Manual Testing Steps:
1. Execute complete workflow for each TGDP documentation type
2. Verify content extraction from diverse notebook and test file formats
3. Validate cross-reference quality and semantic appropriateness
4. Test template selection and compliance validation
5. Confirm MkDocs integration with complex documentation structures
6. Verify performance with large-scale documentation projects
7. Test error handling and recovery across all failure scenarios
8. Validate Kit MCP integration and caching behavior

## Performance Considerations

### Optimization Priorities:
- **Agent Coordination**: Minimize overhead in three-phase orchestration
- **Kit MCP Caching**: Maximize benefit from symbol extraction caching
- **Content Processing**: Efficient handling of large notebooks and test suites
- **Cross-Reference Calculation**: Fast semantic analysis of documentation relationships
- **Template Processing**: Quick template selection and compliance validation

### Scalability Factors:
- **Documentation Volume**: System scales with number and size of documentation files
- **Codebase Size**: Kit MCP symbol caching enables efficient large codebase analysis
- **Content Sources**: Performance impacts from notebook and test file processing
- **Cross-Reference Density**: Computational complexity increases with documentation interconnections

## Migration Notes

### From Basic Documentation Commands:
- Existing template/.opencode/ configurations preserved and enhanced
- Current workflow patterns maintained with added intelligence
- Template compliance introduced gradually with migration support
- Content extraction capabilities added without disrupting existing processes

### TGDP Template Integration:
- Templates can be embedded during copier instantiation
- Alternatively, reference external TGDP repository
- Template type tracked in ticket frontmatter
- Compliance guidelines applied during review phase

## References

- Template location: `template/.opencode/`
- Agent orchestration patterns: `template/.opencode/command/research.md`
- Kit MCP integration: Codebase agent configurations in `template/.opencode/agent/`
- TGDP templates: External reference or embedded resources
