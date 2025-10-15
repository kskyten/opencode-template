# Agentic Copier template
I want to create a Copier template for an opencode based LLM coding system based on the agentic system in @lib/agentic/ . The initial draft for the template is located in @template/ .
The quickstart documentation for Copier is located in @thoughts/external-docs/copier-quickstart.md .
I want to use mkdocs for documenting projects using the LLM coding system. Using mkdocs is documented in @thoughts/external-docs/mkdocs-getting-started.md .
The agentic system is documented in @lib/agentic/docs/ .
Mkdocs also typically uses the docs directory for documenting a codebase.
I want to be able to use my template based on the agentic system and mkdocs together.
The agentic system uses a thoughts directory for storing tickets, plans, research related to code development that is also a source for user and machine readable form of documentation.
I want to document the use of my template in a docs directory in the root directory of this repo.
I also want to include a docs and thoughts directory in the template itself (in the `template` directory)
I want to use the core documentation template pack from the Good Docs project. These templates and documentation for the good docs project is located in @lib/tgdp-templates .
Do not create additional agents or commands for creating documentation yet. I want to design the system that integrated the agentic coding system, mkdocs and the good docs project seamlessly to create a comprehensive system for software development using LLMs and creating documentation that is both human and machine readable. I want to package this whole system as a copier template. Creating commands and agents for generating the initial thoughts directory for an existing codebase and creating documentation is the next step after designing this comprehensive system. Do not implement these yet. Think hard how these different components can fit together.

