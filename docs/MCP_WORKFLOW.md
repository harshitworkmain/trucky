# Trucky MCP Servers & Semi-Auto Workflow

## Model Roles
| Model | Role | Responsibilities |
|-------|------|-----------------|
| **mimo** | Planner/Organizer | Plan, research, documentation, coordinate workflow |
| **deepseek** | Code Generator | Generate code based on mimo's implementation plans |

---

## MCP Servers (All Free Tier)

### Core Stack (Use Throughout)

| # | Server | Purpose | Cost | Key Needed |
|---|--------|---------|------|------------|
| 1 | **Filesystem MCP** | Read/write/edit files | Free | No |
| 2 | **GitHub MCP** | Git ops, commits, PRs | Free | GitHub PAT |
| 3 | **Playwright MCP** | Browser testing, screenshots | Free | No |
| 4 | **PostgreSQL MCP** | DB queries, schema mgmt | Free | No |
| 5 | **Docker MCP** | Container management | Free | No |
| 6 | **Stitch MCP** | AI UI/UX design generation | Free | Google Account |

### Optional (Phase 2+)

| # | Server | Purpose | Cost | Key Needed |
|---|--------|---------|------|------------|
| 7 | **Kubernetes MCP** | K8s cluster mgmt | Free | No |
| 8 | **AWS Labs MCP** | AWS integrations | Free | AWS Account |

---

## Semi-Auto Workflow

### Phase 1: Planning (mimo)
```
1. mimo researches requirements
2. mimo creates IMPLEMENTATION_PLAN.md
3. mimo identifies which MCP servers to use for the task
4. mimo passes plan to deepseek
```

### Phase 2: Code Generation (deepseek)
```
1. deepseek reads IMPLEMENTATION_PLAN.md
2. deepseek generates code files
3. deepseek uses Filesystem MCP to write files
4. deepseek uses GitHub MCP to commit changes
5. deepseek runs `npm run docs` to auto-update docs
```

### Phase 3: Verification (mimo + MCP)
```
1. mimo reviews generated code
2. Playwright MCP runs browser tests
3. PostgreSQL MCP verifies schema
4. npm run docs already updated everything
```

### Phase 4: Iteration
```
1. If issues found → mimo creates fix plan
2. deepseek implements fixes
3. deepseek runs `npm run docs` again
4. Repeat until working
```

### 🚀 Automatic Docs Update (Do NOT Skip)
Deepseek **must** run `npm run docs` (or `node scripts/update-docs.mjs`) after every code generation batch.
This script auto-detects what's been built and updates:
- `memory.md`    → progress log + next steps
- `README.md`    → progress badge
- `IMPLEMENTATION_PLAN.md` → marks completed tasks

> `npm run postbuild` runs automatically on `npm run build`. For non-build changes, run `npm run docs` manually.

---

## MCP Server Configurations

### Filesystem MCP
```json
"filesystem": {
  "command": "npx",
  "args": ["-y", "@modelcontextprotocol/server-filesystem", "/home/harshit/Documents/NN/trucky"]
}
```

### GitHub MCP
```json
"github": {
  "command": "npx",
  "args": ["-y", "@modelcontextprotocol/server-github"],
  "env": {
    "GITHUB_PERSONAL_ACCESS_TOKEN": "YOUR_GITHUB_PAT"
  }
}
```

### Playwright MCP
```json
"playwright": {
  "command": "npx",
  "args": ["-y", "@playwright/mcp"]
}
```

### PostgreSQL MCP
```json
"postgresql": {
  "command": "npx",
  "args": ["-y", "@modelcontextprotocol/server-postgres", "postgresql://user:pass@localhost:5432/trucky"]
}
```

### Docker MCP
```json
"docker": {
  "command": "npx",
  "args": ["-y", "@modelcontextprotocol/server-docker"]
}
```

### Stitch MCP (UI/UX Design)
```json
"stitch": {
  "command": "npx",
  "args": ["-y", "stitch-mcp"]
}
```

> **Note:** Stitch MCP requires Google account authentication on first use. It will prompt you to authenticate via browser.

---

## Workflow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                    SEMI-AUTO WORKFLOW                        │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────┐    ┌──────────┐    ┌──────────┐              │
│  │   mimo   │───▶│ deepseek │───▶│   MCP    │              │
│  │ (Plan)   │    │ (Code)   │    │ (Verify) │              │
│  └──────────┘    └──────────┘    └──────────┘              │
│       │               │               │                     │
│       ▼               ▼               ▼                     │
│  ┌──────────┐    ┌──────────┐    ┌──────────┐              │
│  │ Research │    │ Generate │    │ Test     │              │
│  │ Plan     │    │ Files    │    │ Validate │              │
│  │ Document │    │ Commit   │    │ Report   │              │
│  └──────────┘    └──────────┘    └──────────┘              │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## Task Assignment Matrix

| Task | mimo | deepseek | Filesystem | GitHub | Playwright | Postgres | Stitch |
|------|------|----------|------------|--------|------------|----------|--------|
| Research requirements | ✅ | - | - | - | - | - | - |
| Create implementation plan | ✅ | - | - | - | - | - | - |
| Generate code | - | ✅ | ✅ | - | - | - | - |
| Write files | - | ✅ | ✅ | - | - | - | - |
| Git commit | - | ✅ | - | ✅ | - | - | - |
| Run tests | ✅ | - | - | - | ✅ | - | - |
| Verify DB schema | ✅ | - | - | - | - | ✅ | - |
| Generate UI design | ✅ | - | - | - | - | - | ✅ |
| Update documentation | ✅ | - | ✅ | ✅ | - | - | - |
| Auto-sync docs (npm run docs) | - | ✅ | - | ✅ | - | - | - |

---

## MCP Server Keys

### Required Keys (User Must Provide)
| Server | Key Type | Where to Get |
|--------|----------|--------------|
| GitHub MCP | `GITHUB_PERSONAL_ACCESS_TOKEN` | github.com → Settings → Developer settings → Personal access tokens |

### No Keys Needed
- Filesystem MCP
- Playwright MCP
- PostgreSQL MCP (uses DATABASE_URL from .env)
- Docker MCP

---

## Usage Examples

### Example 1: Create a New Feature
```
User: "Create load posting feature"
→ mimo: Researches, creates IMPLEMENTATION_PLAN.md
→ deepseek: Reads plan, generates code using Filesystem MCP
→ deepseek: Runs `npm run docs` to auto-update docs
→ deepseek: Commits using GitHub MCP
→ mimo: Reviews, runs Playwright tests
```

### Example 2: Fix a Bug
```
User: "Fix booking status update bug"
→ mimo: Investigates, identifies issue
→ deepseek: Implements fix
→ deepseek: Runs `npm run docs`
→ deepseek: Commits fix
→ mimo: Verifies with tests
```

### Example 3: Database Migration
```
User: "Add new column to loads table"
→ mimo: Creates migration plan
→ deepseek: Updates Prisma schema
→ deepseek: Runs db:push
→ deepseek: Runs `npm run docs`
→ mimo: Verifies with PostgreSQL MCP
```
