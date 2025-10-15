# Feature scoping

1. no, do not include CI/CD
2. no, code quality tools is a separate and language dependent concenr
3. Include example tickets for common tasks to bootstrap the system.
Other examples should only be included if they are independent of the project and can be used accross different projects.
4. It should be possible to share thoughts globally for all projects in an organization from a central repository. It should also be possible to include private thoughts that are not shared in a public repo. Team collaboration features are a great idea. Think hard about the design and make sure these can be added later. For now do not implement agents or commands for this.
5. No, only mkdocs outputs should be supported
6. Think hard about this and suggest options. The system already works well with git since it is comprised of markdown files. If there are workflows or processes that can improve the system further, take this into account when designing the system
7. No, this is out of scope
8. This ticket is for the language agnostic base system. More specialized systems can build on top of this.
9. The current system works well with git, so it should naturally integrate well with developer workflows. If there are additional improvements that can easily be made without complicating the markdown+git system, take this into account in the design
10. Use git and refer to the previous answer in 4.


