const API = "https://taskflow-3evb.onrender.com";

async function handleResponse(res, fallbackMessage) {
  if (!res.ok) {
    let message = fallbackMessage;
    try {
      const data = await res.json();
      message = data.message || fallbackMessage;
    } catch {
      // ignore JSON parsing errors and use fallback message
    }
    throw new Error(message);
  }
  return res.json();
}

export async function getCategories(userId) {
  const res = await fetch(`${API}/categories?user_id=${userId}`);
  return handleResponse(res, "Failed to load categories");
}

export async function getTasks(params) {
  const qs = new URLSearchParams(params).toString();
  const res = await fetch(`${API}/tasks?${qs}`);
  return handleResponse(res, "Failed to load tasks");
}

export async function createTask(payload) {
  const res = await fetch(`${API}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return handleResponse(res, "Failed to create task");
}

export async function deleteTask(id) {
  const res = await fetch(`${API}/tasks/${id}`, {
    method: "DELETE",
  });
  return handleResponse(res, "Failed to delete task");
}

export async function patchTask(id, payload) {
  const res = await fetch(`${API}/tasks/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return handleResponse(res, "Failed to update task");
}

export async function searchUsers(q) {
  const res = await fetch(`${API}/users?q=${encodeURIComponent(q)}`);
  return handleResponse(res, "Failed to search users");
}

export async function getAssignees(taskId) {
  const res = await fetch(`${API}/assignees?task_id=${taskId}`);
  return handleResponse(res, "Failed to load assignees");
}

export async function addAssignee(taskId, assigneeUserId) {
  const res = await fetch(`${API}/assignees`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      task_id: taskId,
      assignee_user_id: assigneeUserId,
    }),
  });
  return handleResponse(res, "Failed to invite assignee");
}

export async function removeAssignee(taskId, assigneeUserId) {
  const res = await fetch(`${API}/assignees/${taskId}/${assigneeUserId}`, {
    method: "DELETE",
  });
  return handleResponse(res, "Failed to remove assignee");
}

// pending invite list
export async function getPendingInvites(userId) {
  const res = await fetch(`${API}/assignees/pending?user_id=${userId}`);
  return handleResponse(res, "Failed to load pending invitations");
}

// accept invite
export async function acceptInvite(taskId, assigneeUserId) {
  const res = await fetch(`${API}/assignees/accept`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      task_id: taskId,
      assignee_user_id: assigneeUserId,
    }),
  });
  return handleResponse(res, "Failed to accept invitation");
}

// reject invite
export async function rejectInvite(taskId, assigneeUserId) {
  const res = await fetch(`${API}/assignees/reject`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      task_id: taskId,
      assignee_user_id: assigneeUserId,
    }),
  });
  return handleResponse(res, "Failed to reject invitation");
}

export async function getUserById(userId) {
  const res = await fetch(`${API}/users/${userId}`);
  return handleResponse(res, "Failed to load user");
}