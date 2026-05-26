const BASE_URL = process.env.JOPLIN_BASE_URL ?? "http://localhost:41184";
const TOKEN = process.env.JOPLIN_TOKEN ?? "";

async function joplinFetch(path: string, options: RequestInit = {}): Promise<unknown> {
  const separator = path.includes("?") ? "&" : "?";
  const url = `${BASE_URL}${path}${separator}token=${TOKEN}`;
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Joplin API ${res.status}: ${text}`);
  }
  return res.json();
}

// Notes
export async function searchNotes(query: string, limit = 20) {
  return joplinFetch(`/search?query=${encodeURIComponent(query)}&type=note&limit=${limit}&fields=id,title,body,parent_id,updated_time`);
}

export async function getNote(id: string) {
  return joplinFetch(`/notes/${id}?fields=id,title,body,parent_id,updated_time,source_url`);
}

export async function listNotes(folderId?: string, limit = 50) {
  const path = folderId ? `/folders/${folderId}/notes?limit=${limit}&fields=id,title,updated_time` : `/notes?limit=${limit}&fields=id,title,updated_time`;
  return joplinFetch(path);
}

export async function createNote(title: string, body: string, parentId?: string) {
  return joplinFetch("/notes", {
    method: "POST",
    body: JSON.stringify({ title, body, ...(parentId ? { parent_id: parentId } : {}) }),
  });
}

export async function updateNote(id: string, fields: { title?: string; body?: string; parent_id?: string }) {
  return joplinFetch(`/notes/${id}`, {
    method: "PUT",
    body: JSON.stringify(fields),
  });
}

// Notebooks (folders)
export async function listFolders() {
  return joplinFetch("/folders?fields=id,title,parent_id");
}

export async function getFolder(id: string) {
  return joplinFetch(`/folders/${id}?fields=id,title,parent_id`);
}

// Tags
export async function listTags() {
  return joplinFetch("/tags?fields=id,title");
}

export async function createTag(title: string) {
  return joplinFetch("/tags", { method: "POST", body: JSON.stringify({ title }) });
}

export async function getNoteTags(noteId: string) {
  return joplinFetch(`/notes/${noteId}/tags?fields=id,title`);
}

export async function addTagToNote(tagId: string, noteId: string) {
  return joplinFetch(`/tags/${tagId}/notes`, { method: "POST", body: JSON.stringify({ id: noteId }) });
}

export async function removeTagFromNote(tagId: string, noteId: string) {
  return joplinFetch(`/tags/${tagId}/notes/${noteId}`, { method: "DELETE" });
}

// Resources (attachments)
export async function listResources(limit = 50) {
  return joplinFetch(`/resources?limit=${limit}&fields=id,title,mime,size,updated_time`);
}

export async function getResource(id: string) {
  return joplinFetch(`/resources/${id}?fields=id,title,mime,size,updated_time,filename`);
}

export async function getNoteResources(noteId: string) {
  return joplinFetch(`/notes/${noteId}/resources?fields=id,title,mime,size,filename`);
}
