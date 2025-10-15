# Core features

1. Create the following commands:
/doc-ticket
/doc-research
/doc-plan
/doc-write
/doc-review

Use the initial drafts at @lib/opencode-docs/template/.opencode/command as a starting point

2. Start with all the mentioned documentation types. The commands and agents should ideally be agnostic to the type of documentation and reference tgdp templates, guides and processes for any give documentation type. The TGDP project has templates for multiple different documentation types and it should be possible to use ny of them.

3. The ross-referencing should be done by an opencode agent during the research or plan phase of the documentation process. See how similar are used for codebase locating and analyzing agents in: 
@lib/agentic/agent/codebase-analyzer.md
@lib/agentic/agent/codebase-locator.md

4. The metadata should enable rich querying and relational reasoning for different types of documentations Think hard about what types of metadata is needed. Including tags, relationships, audience and difficulty levels in the metadata is a good starting point

5. Yes, it should integrate with mkdocs
6. It is primarily intended for technical writers and developers
7. The ideal workflow would use a multistep process with a ticket, research, plan, write and review stages using the different opencode agents and commnds that each generate intermediate markdown files with frontmatters to manage the context for LLMs effectively and allowing a human to intervene and steer the process. There should be agents to help automate the process
