# Feature scoping

1. Use a custom schema optimized for the agentic workflow
2. It should be possible to generate documents for external documentation using opencode agents. Archiving old documents and managing syncing should be performed manually
3. git submodules and symlinks are both acceptable. Think about different alternatives and which suit our requirements best
4. Hard coding the good docs template based on the documentation type, automatically matching and manually specifying are all viable options and the merits of these different options should be considered on a case-by-case basis. For this initial ticket start simple.
5. Use pre-configured sensible defaults based on task complexity and allow overriding these during the template setup
6. Yes, there should be a standard pattern
7. Yes
8. Allow generating external documentation by including the repositories of external dependencies in a directory where the contents of this directory are gitignored. Use opencode agents and commands to generate the necessary documentation into the thoughts directory

