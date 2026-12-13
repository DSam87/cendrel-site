# Security and Secret Management

- Never read, print, modify or expose `.env.local` or other files containing credentials.
- Never disclose API keys, access tokens, passwords or environment variable secrets.
- Never expose server-side secrets through client-side code or `NEXT_PUBLIC_` variables.
- Never include real credentials in source code, tests, logs, documentation or Git commits.
- Use environment variable references instead of hardcoded credentials.
- Use `.env.example` with placeholder values only when documenting required configuration.
- Verify environment variable availability without displaying their values.
- If access to sensitive configuration is required, stop and request authorization from the project owner.