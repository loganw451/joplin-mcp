import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import * as joplin from "./joplin.js";

const server = new McpServer({
  name: "joplin-mcp",
  version: "0.1.0",
});

// --- Notes ---

server.tool(
  "search_notes",
  "Search Joplin notes by keyword",
  { query: z.string().describe("Search query"), limit: z.number().int().min(1).max(100).optional().describe("Max results (default 20)") },
  async ({ query, limit }) => {
    const result = await joplin.searchNotes(query, limit);
    return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
  }
);

server.tool(
  "get_note",
  "Get the full content of a Joplin note by ID",
  { id: z.string().describe("Note ID") },
  async ({ id }) => {
    const result = await joplin.getNote(id);
    return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
  }
);

server.tool(
  "list_notes",
  "List notes, optionally filtered by notebook (folder) ID",
  {
    folder_id: z.string().optional().describe("Notebook ID to list notes from"),
    limit: z.number().int().min(1).max(200).optional().describe("Max results (default 50)"),
  },
  async ({ folder_id, limit }) => {
    const result = await joplin.listNotes(folder_id, limit);
    return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
  }
);

server.tool(
  "create_note",
  "Create a new Joplin note",
  {
    title: z.string().describe("Note title"),
    body: z.string().describe("Note body (Markdown)"),
    parent_id: z.string().optional().describe("Notebook ID to place the note in"),
  },
  async ({ title, body, parent_id }) => {
    const result = await joplin.createNote(title, body, parent_id);
    return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
  }
);

server.tool(
  "update_note",
  "Update an existing Joplin note's title, body, or parent notebook",
  {
    id: z.string().describe("Note ID"),
    title: z.string().optional().describe("New title"),
    body: z.string().optional().describe("New body (Markdown)"),
    parent_id: z.string().optional().describe("New notebook ID"),
  },
  async ({ id, title, body, parent_id }) => {
    const result = await joplin.updateNote(id, { title, body, parent_id });
    return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
  }
);

// --- Notebooks ---

server.tool(
  "list_folders",
  "List all Joplin notebooks (folders)",
  {},
  async () => {
    const result = await joplin.listFolders();
    return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
  }
);

server.tool(
  "get_folder",
  "Get a Joplin notebook by ID",
  { id: z.string().describe("Notebook ID") },
  async ({ id }) => {
    const result = await joplin.getFolder(id);
    return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
  }
);

// --- Tags ---

server.tool(
  "list_tags",
  "List all Joplin tags",
  {},
  async () => {
    const result = await joplin.listTags();
    return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
  }
);

server.tool(
  "create_tag",
  "Create a new Joplin tag",
  { title: z.string().describe("Tag name") },
  async ({ title }) => {
    const result = await joplin.createTag(title);
    return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
  }
);

server.tool(
  "get_note_tags",
  "Get all tags attached to a note",
  { note_id: z.string().describe("Note ID") },
  async ({ note_id }) => {
    const result = await joplin.getNoteTags(note_id);
    return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
  }
);

server.tool(
  "add_tag_to_note",
  "Attach a tag to a note",
  { tag_id: z.string().describe("Tag ID"), note_id: z.string().describe("Note ID") },
  async ({ tag_id, note_id }) => {
    await joplin.addTagToNote(tag_id, note_id);
    return { content: [{ type: "text", text: "Tag added." }] };
  }
);

server.tool(
  "remove_tag_from_note",
  "Remove a tag from a note",
  { tag_id: z.string().describe("Tag ID"), note_id: z.string().describe("Note ID") },
  async ({ tag_id, note_id }) => {
    await joplin.removeTagFromNote(tag_id, note_id);
    return { content: [{ type: "text", text: "Tag removed." }] };
  }
);

// --- Resources ---

server.tool(
  "list_resources",
  "List Joplin resources (attachments)",
  { limit: z.number().int().min(1).max(200).optional().describe("Max results (default 50)") },
  async ({ limit }) => {
    const result = await joplin.listResources(limit);
    return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
  }
);

server.tool(
  "get_resource",
  "Get metadata for a Joplin resource by ID",
  { id: z.string().describe("Resource ID") },
  async ({ id }) => {
    const result = await joplin.getResource(id);
    return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
  }
);

server.tool(
  "get_note_resources",
  "List all resources (attachments) attached to a note",
  { note_id: z.string().describe("Note ID") },
  async ({ note_id }) => {
    const result = await joplin.getNoteResources(note_id);
    return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
  }
);

// Start
const transport = new StdioServerTransport();
await server.connect(transport);
