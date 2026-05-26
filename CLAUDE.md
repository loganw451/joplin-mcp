# joplin-mcp

MCP server that exposes the Joplin Data API to Claude.

## Stack

- **Runtime**: Node.js (ESM)
- **Language**: TypeScript
- **MCP SDK**: `@modelcontextprotocol/sdk`
- **Joplin API**: REST on `http://localhost:41184` (requires Joplin desktop with Web Clipper service enabled)

## Setup

```bash
npm install
```

Copy `.env.example` to `.env` and fill in `JOPLIN_TOKEN` (find it in Joplin → Tools → Options → Web Clipper).

## Commands

| Command | Description |
|---|---|
| `npm run dev` | Run with `tsx` (no build needed) |
| `npm run build` | Compile to `dist/` |
| `npm start` | Run compiled output |

## Environment variables

| Variable | Default | Description |
|---|---|---|
| `JOPLIN_TOKEN` | *(required)* | Joplin API token |
| `JOPLIN_BASE_URL` | `http://localhost:41184` | Joplin Data API base URL |

## Adding to Claude Code

Add to `.claude/settings.json` (project) or `~/.claude/settings.json` (global):

```json
{
  "mcpServers": {
    "joplin": {
      "command": "node",
      "args": ["/path/to/joplin-mcp/dist/index.js"],
      "env": {
        "JOPLIN_TOKEN": "your-token-here"
      }
    }
  }
}
```

Or for development (no build step):

```json
{
  "mcpServers": {
    "joplin": {
      "command": "npx",
      "args": ["tsx", "/path/to/joplin-mcp/src/index.ts"],
      "env": {
        "JOPLIN_TOKEN": "your-token-here"
      }
    }
  }
}
```

## Tools exposed

| Tool | Description |
|---|---|
| `search_notes` | Full-text search |
| `get_note` | Get note by ID (with body) |
| `list_notes` | List notes, optionally by notebook |
| `create_note` | Create a note |
| `update_note` | Update title/body/notebook |
| `list_folders` | List all notebooks |
| `get_folder` | Get notebook by ID |
| `list_tags` | List all tags |
| `create_tag` | Create a tag |
| `get_note_tags` | Tags on a note |
| `add_tag_to_note` | Attach tag to note |
| `remove_tag_from_note` | Detach tag from note |
| `list_resources` | List attachments |
| `get_resource` | Get attachment metadata |
| `get_note_resources` | Attachments on a note |
