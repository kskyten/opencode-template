# Core features

1. LLM based coding is often done in an unstructured way. This template provides a structured system for using opencode in a systematic way. Not only will this improve the quality of the code opencode generates, but it will also improve processes by documenting decisions, figuring out requirements, scoping, improving research, etc.
2. The primary users are individual developers as well as teams
3. The user should be able to use opencode commands like /ticket, /research and opencode agents
4. There should be a `docs/`, `thoughts/` and `.opencode` directories in the root directory of the project.
I'm uncertain what is the best way to structure the documentation related to the agentic coding system and the documentation for the code repository itself. I'm also not certain how the `thoughts` directory should integrate with mkdocs. The `thoughts` directory contains plenty of useful information that would be useful to render properly with mkdocs. One option would be to place the `thoughts` directory inside the `docs` directory. It may also be possible to include documents from outside the `docs` directory in mkdocs or exclude documents inside the `docs` directory.
5. This template should work with both new and existing codebases
6. The system should be language agnostic, but can be specialized to different languages by customizing the template
7. Opencode agents require specifying the LLM model to use in the agent definition markdown files. It would be useful to have different categories of models (i.e expensive sophisticated models like claude-opus-4.1 for difficult tasks and small, fast and cheap models for other agents). The template should ask which specific model to use for each of these categories.
