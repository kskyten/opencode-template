# Core features

1. This should help both for getting started on new projects as well as initializing thoughts for an existing project
2. both
3. It should create architecture documentation as markdown files in in the thoughts/architecture directory
to document system design and decisions
For a new project it should ask questions interactively, for existing projects it should figure out the architecture and system design using the codebase analysis agents.
Initializing the architecture documentation should be an iterative process. It should be quick and easy to get started by just running the command to get a useful starting point for the architecture documentation. Thinking sbout the requirementes further, I think it is best to create two commands. The first, /init-arch, which asks questions interactively for a new project and analyzes current code to create architecture documentation from scratch. The seconds, /doc-arch, which analyzes an existing codebase using agents to create a starting point for system design documentation. 
4. /init-arch should be interactive and /doc-arch should use sensible defaults
5. Yes, these agents should be used to extract the architecture documentation from an existing code repo
6. It should work for a project of any size. For a large project a multi-step workflow where the architecture is broken into smaller pieces may be necessary
7. Use the same patterns for now


