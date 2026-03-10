import { useEffect, useMemo, useRef, useState } from "react";
import { s, ui } from "./styles";
import {
  getCategories,
  getTasks,
  createTask,
  deleteTask,
  patchTask,
  searchUsers,
  addAssignee,
  removeAssignee,
  getPendingInvites,
  acceptInvite,
  rejectInvite,
  getUserById,
} from "./api";

// Test User1,2,3
const USER_ID = "851adba1-c6cf-4e8e-a244-bb992164d352";
// const USER_ID = "5d45b695-69f0-496b-90c3-0df071930ba1";
// const USER_ID = "53882da4-8bac-4409-bf72-8173aa7f54ec";

function formatDue(due) {
  if (!due) return "—";
  return new Date(due).toLocaleDateString();
}

function isToday(dateStr) {
  if (!dateStr) return false;
  const d = new Date(dateStr);
  const now = new Date();
  return (
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate()
  );
}

// Main App Component
export default function App() {
  const GlobalOverride = (
    <style>{`
      html, body, #root { height: 100%; margin: 0; }
      body { background: ${ui.bg}; }
      #root { max-width: none !important; padding: 0 !important; margin: 0 !important; }
      * { box-sizing: border-box; }
    `}</style>
  );

  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const [sort, setSort] = useState("created_desc");

  const [categories, setCategories] = useState([]);
  const [allTasks, setAllTasks] = useState([]);
  const [pendingInvites, setPendingInvites] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [selectedId, setSelectedId] = useState(null);
  const [openDetail, setOpenDetail] = useState(false);

  const [sidebarView, setSidebarView] = useState({
    type: "dashboard", // dashboard | category | pending_invites
    value: "all", // all | in_progress | completed | categoryId | pending
  });

  const selectedTask = useMemo(
    () => allTasks.find((t) => t.id === selectedId),
    [allTasks, selectedId],
  );

  const [openAdd, setOpenAdd] = useState(false);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [newStatus, setNewStatus] = useState("pending");
  const [newCategoryId, setNewCategoryId] = useState("");

  const [userQuery, setUserQuery] = useState("");
  const [userResults, setUserResults] = useState([]);
  const [pickedAssignees, setPickedAssignees] = useState([]);
  const [showDD, setShowDD] = useState(false);
  const ddRef = useRef(null);

  const handleError = (err, fallback, { silent } = {}) => {
    console.error(err);
    if (silent) return;
    setError(err?.message || fallback);
  };

  async function reload() {
    setLoading(true);
    try {
      const [cats, all, pending, user] = await Promise.all([
        getCategories(USER_ID),
        getTasks({ user_id: USER_ID }),
        getPendingInvites(USER_ID),
        getUserById(USER_ID),
      ]);

      setCurrentUser(user || null);
      setCategories(Array.isArray(cats) ? cats : []);
      setAllTasks(Array.isArray(all) ? all : []);
      setPendingInvites(Array.isArray(pending) ? pending : []);
      setError("");
    } catch (err) {
      setCurrentUser(null);
      handleError(err, "Unable to load data");
      setCategories([]);
      setAllTasks([]);
      setPendingInvites([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    reload();
  }, []);

  useEffect(() => {
    function onDocClick(e) {
      if (!ddRef.current) return;
      if (!ddRef.current.contains(e.target)) setShowDD(false);
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  useEffect(() => {
    let alive = true;

    async function run() {
      const qq = userQuery.trim();
      if (qq.length < 1) {
        setUserResults([]);
        return;
      }

      try {
        const res = await searchUsers(qq);
        if (!alive) return;

        const picked = new Set(pickedAssignees.map((p) => p.id));
        setUserResults(
          Array.isArray(res) ? res.filter((u) => !picked.has(u.id)) : [],
        );
      } catch (err) {
        handleError(err, "Unable to search users", { silent: true });
        if (!alive) return;
        setUserResults([]);
      }
    }

    run();
    return () => {
      alive = false;
    };
  }, [userQuery, pickedAssignees]);

  const counts = useMemo(() => {
    const map = new Map();
    for (const t of allTasks) {
      map.set(
        t.category_id || "__none__",
        (map.get(t.category_id || "__none__") || 0) + 1,
      );
    }
    return map;
  }, [allTasks]);

  const totalCount = allTasks.length;
  const progressCount = allTasks.filter(
    (t) => t.status === "in_progress",
  ).length;
  const completedCount = allTasks.filter(
    (t) => t.status === "completed",
  ).length;

  const todayTasks = useMemo(
    () => allTasks.filter((t) => isToday(t.due_date)).slice(0, 3),
    [allTasks],
  );

  const visibleTasks = useMemo(() => {
    let base = [...allTasks];

    if (sidebarView.type === "dashboard") {
      if (sidebarView.value === "in_progress") {
        base = base.filter((t) => t.status === "in_progress");
      } else if (sidebarView.value === "completed") {
        base = base.filter((t) => t.status === "completed");
      }
    } else if (sidebarView.type === "category") {
      base = base.filter((t) => t.category_id === sidebarView.value);
    }

    if (q.trim()) {
      const query = q.trim().toLowerCase();
      base = base.filter((t) => {
        const title = t.title?.toLowerCase() || "";
        const description = t.description?.toLowerCase() || "";
        const categoryName =
          categories.find((c) => c.id === t.category_id)?.name?.toLowerCase() ||
          "";
        const assigneeNames = Array.isArray(t.assignees)
          ? t.assignees.map((a) => a.name?.toLowerCase() || "").join(" ")
          : "";

        return (
          title.includes(query) ||
          description.includes(query) ||
          categoryName.includes(query) ||
          assigneeNames.includes(query)
        );
      });
    }

    if (status) {
      base = base.filter((t) => t.status === status);
    }

    if (sort === "due_asc") {
      base.sort(
        (a, b) =>
          new Date(a.due_date || "9999-12-31") -
          new Date(b.due_date || "9999-12-31"),
      );
    } else if (sort === "due_desc") {
      base.sort(
        (a, b) =>
          new Date(b.due_date || "1970-01-01") -
          new Date(a.due_date || "1970-01-01"),
      );
    } else {
      base.sort(
        (a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0),
      );
    }

    return base;
  }, [allTasks, sidebarView, q, status, sort, categories]);

  const visiblePendingInvites = useMemo(() => {
    let base = [...pendingInvites];

    if (q.trim()) {
      const query = q.trim().toLowerCase();
      base = base.filter((t) => {
        const title = t.title?.toLowerCase() || "";
        const description = t.description?.toLowerCase() || "";
        const categoryName = t.category_name?.toLowerCase() || "";

        return (
          title.includes(query) ||
          description.includes(query) ||
          categoryName.includes(query)
        );
      });
    }

    if (sort === "due_asc") {
      base.sort(
        (a, b) =>
          new Date(a.due_date || "9999-12-31") -
          new Date(b.due_date || "9999-12-31"),
      );
    } else if (sort === "due_desc") {
      base.sort(
        (a, b) =>
          new Date(b.due_date || "1970-01-01") -
          new Date(a.due_date || "1970-01-01"),
      );
    } else {
      base.sort(
        (a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0),
      );
    }
    return base;
  }, [pendingInvites, q, sort]);

  const mainTitle = useMemo(() => {
    if (sidebarView.type === "pending_invites") return "Pending Invitations";
    if (sidebarView.type === "dashboard") {
      if (sidebarView.value === "in_progress") return "In Progress Tasks";
      if (sidebarView.value === "completed") return "Completed Tasks";
      return "Task In Process";
    }
    return (
      categories.find((c) => c.id === sidebarView.value)?.name ||
      "Task In Process"
    );
  }, [sidebarView, categories]);

  function openAddModal() {
    setNewCategoryId(sidebarView.type === "category" ? sidebarView.value : "");
    setOpenAdd(true);
  }

  function closeAddModal() {
    setOpenAdd(false);
    setTitle("");
    setDesc("");
    setDueDate("");
    setNewStatus("pending");
    setNewCategoryId("");
    setPickedAssignees([]);
    setUserQuery("");
    setUserResults([]);
    setShowDD(false);
  }

  function pickUser(u) {
    setPickedAssignees((prev) => [...prev, u]);
    setUserQuery("");
    setShowDD(false);
  }

  function removePicked(id) {
    setPickedAssignees((prev) => prev.filter((p) => p.id !== id));
  }

  // API calls for assignee
  async function onAddTask() {
    if (!title.trim()) {
      alert("Please enter title");
      return;
    }

    try {
      const payload = {
        user_id: USER_ID,
        category_id: newCategoryId || null,
        title: title.trim(),
        description: desc.trim() || null,
        status: newStatus || "pending",
        due_date: dueDate ? new Date(dueDate).toISOString() : null,
      };

      console.log("Create payload:", payload);

      const created = await createTask(payload);
      console.log("Created task:", created);

      if (!created || !created.id) {
        throw new Error("Task created response is invalid");
      }

      if (pickedAssignees.length > 0) {
        console.log("pickedAssignees before invite:", pickedAssignees);

        await Promise.all(
          pickedAssignees.map((a) =>
            addAssignee(created.id, a.id).catch((err) => {
              console.error("Invite failed:", err);
            }),
          ),
        );
      }

      await reload();
      closeAddModal();
      setSelectedId(created.id);

      alert("Task created successfully");
    } catch (err) {
      console.error("Create task error:", err);
      alert(err.message || "Unable to create task");
    }
  }

  // delete task
  async function onDeleteTask(id) {
    try {
      await deleteTask(id);
      setOpenDetail(false);
      await reload();
    } catch (err) {
      handleError(err, "Unable to delete task");
    }
  }

  // update task status
  async function setTaskStatus(id, value) {
    try {
      await patchTask(id, { status: value });
      await reload();
    } catch (err) {
      handleError(err, "Unable to update status");
    }
  }

  async function onRemoveAssignee(taskId, userId) {
    try {
      await removeAssignee(taskId, userId);
      await reload();
    } catch (err) {
      handleError(err, "Unable to remove assignee");
    }
  }

  async function onAcceptInvite(taskId) {
    try {
      await acceptInvite(taskId, USER_ID);
      await reload();
    } catch (err) {
      handleError(err, "Unable to accept invitation");
    }
  }

  async function onRejectInvite(taskId) {
    try {
      await rejectInvite(taskId, USER_ID);
      await reload();
    } catch (err) {
      handleError(err, "Unable to reject invitation");
    }
  }

  return (
    <div style={s.appRoot}>
      {GlobalOverride}

      <div style={s.idraftLayout}>
        <aside style={s.idraftSidebar}>
          <div style={s.logoBlock}>
            <div style={s.logoText}>TaskFlow</div>
          </div>

          <div style={s.sideSection}>
            <div
              style={s.sideNavItem(
                sidebarView.type === "dashboard" && sidebarView.value === "all",
              )}
              onClick={() =>
                setSidebarView({ type: "dashboard", value: "all" })
              }
            >
              <span>Dashboard</span>
            </div>

            <div
              style={s.sideNavItem(sidebarView.type === "pending_invites")}
              onClick={() =>
                setSidebarView({ type: "pending_invites", value: "pending" })
              }
            >
              <span>Pending</span>
              <span style={s.sideCount}>{pendingInvites.length}</span>
            </div>

            <div
              style={s.sideNavItem(
                sidebarView.type === "dashboard" &&
                  sidebarView.value === "in_progress",
              )}
              onClick={() =>
                setSidebarView({ type: "dashboard", value: "in_progress" })
              }
            >
              <span>In Progress</span>
              <span style={s.sideCount}>{progressCount}</span>
            </div>

            <div
              style={s.sideNavItem(
                sidebarView.type === "dashboard" &&
                  sidebarView.value === "completed",
              )}
              onClick={() =>
                setSidebarView({ type: "dashboard", value: "completed" })
              }
            >
              <span>Completed</span>
              <span style={s.sideCount}>{completedCount}</span>
            </div>
          </div>

          <div style={s.sideLabel}>CATEGORIES</div>

          <div style={s.sideSection}>
            {categories.map((c) => (
              <div
                key={c.id}
                style={s.sideNavItem(
                  sidebarView.type === "category" && sidebarView.value === c.id,
                )}
                onClick={() =>
                  setSidebarView({ type: "category", value: c.id })
                }
              >
                <span>{c.name}</span>
                <span style={s.sideCount}>{counts.get(c.id) || 0}</span>
              </div>
            ))}
          </div>
        </aside>

        <main style={s.idraftMain}>
          <div style={s.idraftTopbar}>
            <div>
              <div style={s.greeting}>
                {currentUser?.name ? `Hi, ${currentUser.name}!` : "Hi!"}
              </div>
              <div style={s.greetingSub}>
                Welcome back to your task dashboard
              </div>
            </div>

            <div style={s.topRightActions}>
              <button style={s.createBtn} onClick={openAddModal}>
                + Create
              </button>

              <div style={s.miniActions}>
                <button
                  style={s.circleBtn}
                  onClick={() =>
                    setSidebarView({
                      type: "pending_invites",
                      value: "pending",
                    })
                  }
                >
                  <img
                    src="https://img.icons8.com/metro/26/1A1A1A/appointment-reminders.png"
                    width="18"
                    height="18"
                    alt="notification"
                    style={{ display: "block" }}
                  />
                </button>
                <div style={s.avatarCircle}>U</div>
              </div>
            </div>
          </div>

          <div style={s.searchPanel}>
            <form
              onSubmit={(e) => e.preventDefault()}
              style={{ flex: 1, display: "flex" }}
            >
              <input
                style={s.searchInputThin}
                placeholder="Search tasks..."
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
            </form>

            <div style={s.selectWrap}>
              <select
                style={s.selectThin}
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="">All status</option>
                <option value="pending">pending</option>
                <option value="in_progress">in_progress</option>
                <option value="completed">completed</option>
              </select>

              <img
                src="https://img.icons8.com/ios-filled/50/FFFFFF/sort-down.png"
                style={s.selectIcon}
              />
            </div>

            <div style={s.selectWrap}>
              <select
                style={s.selectThin}
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="created_desc">Newest</option>
                <option value="due_asc">Due soon</option>
                <option value="due_desc">Due latest</option>
              </select>

              <img
                src="https://img.icons8.com/ios-filled/50/FFFFFF/sort-down.png"
                style={s.selectIcon}
              />
            </div>
          </div>

          {error && <div style={s.errorBanner}>{error}</div>}

          {sidebarView.type === "dashboard" && sidebarView.value === "all" ? (
            <div style={s.dashboardPageGrid}>
              <div style={s.overallCard}>
                <div style={s.cardTitleWhite}>Overall Information</div>

                <div style={s.bigStatsRow}>
                  <div>
                    <div style={s.bigStatNumber}>{totalCount}</div>
                    <div style={s.bigStatText}>tasks in total</div>
                  </div>

                  <div>
                    <div style={s.bigStatNumber}>{completedCount}</div>
                    <div style={s.bigStatText}>done</div>
                  </div>
                </div>

                <div style={s.miniStatGrid}>
                  <div style={s.miniStatCard}>
                    <div style={s.miniStatNumber}>{pendingInvites.length}</div>
                    <div style={s.miniStatLabel}>Pending Invite</div>
                  </div>
                  <div style={s.miniStatCard}>
                    <div style={s.miniStatNumber}>{progressCount}</div>
                    <div style={s.miniStatLabel}>In Progress</div>
                  </div>
                  <div style={s.miniStatCard}>
                    <div style={s.miniStatNumber}>{completedCount}</div>
                    <div style={s.miniStatLabel}>Completed</div>
                  </div>
                </div>
              </div>

              <div style={s.todayCard}>
                <div style={s.cardHeaderRow}>
                  <div style={s.cardTitle}>Today Task</div>
                  <button
                    style={s.seeAllBtn}
                    onClick={() =>
                      setSidebarView({ type: "dashboard", value: "all" })
                    }
                  >
                    See All
                  </button>
                </div>

                <div style={s.todayTaskGrid}>
                  {todayTasks.length > 0 ? (
                    todayTasks.map((t, i) => (
                      <div
                        key={t.id}
                        style={s.todayTaskItem(i)}
                        onClick={() => {
                          setSelectedId(t.id);
                          setOpenDetail(true);
                        }}
                      >
                        <div style={s.priorityTag}>Task</div>
                        <div style={s.todayTaskTitle}>{t.title}</div>
                        <div style={s.todayTaskFooter}>
                          Due {formatDue(t.due_date)}
                        </div>
                      </div>
                    ))
                  ) : (
                    <div style={s.emptyToday}>No task due today</div>
                  )}
                </div>
              </div>

              <div style={s.processCard}>
                <div style={s.cardHeaderRow}>
                  <div style={s.cardTitle}>Task In Process</div>
                  {/* <div style={s.sortHint}>Sort by {sort}</div> */}
                  {/* test sort */}
                </div>

                <div style={s.processTaskGrid}>
                  {visibleTasks.map((t) => (
                    <div
                      key={t.id}
                      style={s.processTaskItem}
                      onClick={() => {
                        setSelectedId(t.id);
                        setOpenDetail(true);
                      }}
                    >
                      <div style={s.processTaskTop}>
                        <div style={s.processTaskIcon}>□</div>
                        <div style={s.processDots}>⋯</div>
                      </div>

                      <div style={s.processTaskTitle}>{t.title}</div>

                      <div style={s.processTaskMeta}>
                        <div>{formatDue(t.due_date)}</div>
                        <span style={s.badge(t.status)}>{t.status}</span>
                      </div>
                    </div>
                  ))}

                  <div style={s.addTaskCard} onClick={openAddModal}>
                    + Add task
                  </div>
                </div>

                {visibleTasks.length === 0 && (
                  <div style={s.emptyStateText}>No tasks found.</div>
                )}
              </div>
            </div>
          ) : sidebarView.type === "pending_invites" ? (
            <div style={s.singleSectionCard}>
              <div style={s.cardHeaderRow}>
                <div style={s.cardTitle}>Pending Invitations</div>
                {/* <div style={s.sortHint}>{pendingInvites.length} invite(s)</div> */}
              </div>

              <div style={s.processTaskGrid}>
                {visiblePendingInvites.map((t) => (
                  <div
                    key={`${t.task_id}-${t.assignee_user_id}`}
                    style={s.processTaskItem}
                  >
                    <div style={s.processTaskTop}>
                      <div style={s.processTaskIcon}>✉</div>
                      <div style={s.processDots}>⋯</div>
                    </div>

                    <div style={s.processTaskTitle}>{t.title}</div>

                    <div style={s.processTaskMeta}>
                      <div>{formatDue(t.due_date)}</div>
                      <span style={s.pill}>
                        {t.category_name || "No category"}
                      </span>
                    </div>

                    <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
                      <button
                        style={s.btn}
                        onClick={() => onAcceptInvite(t.task_id)}
                      >
                        Accept
                      </button>
                      <button
                        style={s.btnGhost}
                        onClick={() => onRejectInvite(t.task_id)}
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {visiblePendingInvites.length === 0 && (
                <div style={s.emptyStateText}>No pending invitations.</div>
              )}
            </div>
          ) : (
            <div style={s.singleSectionCard}>
              <div style={s.cardHeaderRow}>
                <div style={s.cardTitle}>{mainTitle}</div>
                {/* <div style={s.sortHint}>Sort by {sort}</div> */}
              </div>

              <div style={s.processTaskGrid}>
                {visibleTasks.map((t) => (
                  <div
                    key={t.id}
                    style={s.processTaskItem}
                    onClick={() => {
                      setSelectedId(t.id);
                      setOpenDetail(true);
                    }}
                  >
                    <div style={s.processTaskTop}>
                      <div style={s.processTaskIcon}>□</div>
                      <div style={s.processDots}>⋯</div>
                    </div>

                    <div style={s.processTaskTitle}>{t.title}</div>

                    <div style={s.processTaskMeta}>
                      <div>{formatDue(t.due_date)}</div>
                      <span style={s.badge(t.status)}>{t.status}</span>
                    </div>
                  </div>
                ))}

                <div style={s.addTaskCard} onClick={openAddModal}>
                  + Add task
                </div>
              </div>

              {visibleTasks.length === 0 && (
                <div style={s.emptyStateText}>No tasks found.</div>
              )}
            </div>
          )}
        </main>
      </div>

      {openDetail && selectedTask && (
        <div style={s.modalOverlay} onClick={() => setOpenDetail(false)}>
          <div style={s.modal} onClick={(e) => e.stopPropagation()}>
            <div style={s.modalHeader}>
              <b>{selectedTask.title}</b>
              <button style={s.btnGhost} onClick={() => setOpenDetail(false)}>
                Close
              </button>
            </div>

            <div style={{ padding: 16, display: "grid", gap: 12 }}>
              <span style={s.badge(selectedTask.status)}>
                {selectedTask.status}
              </span>
              <span style={s.pill}>Due {formatDue(selectedTask.due_date)}</span>

              {selectedTask.description ? (
                <div>{selectedTask.description}</div>
              ) : (
                <div style={s.muted}>No description</div>
              )}

              <div>
                <b>Assignees</b>
                <div style={{ marginTop: 8, ...s.row }}>
                  {Array.isArray(selectedTask.assignees) &&
                  selectedTask.assignees.length > 0 ? (
                    selectedTask.assignees.map((a) => (
                      <span key={a.id} style={s.pill}>
                        @{a.name}
                        <button
                          style={{ ...s.btnGhost, padding: "2px 8px" }}
                          onClick={() =>
                            onRemoveAssignee(selectedTask.id, a.id)
                          }
                        >
                          x
                        </button>
                      </span>
                    ))
                  ) : (
                    <span style={s.pill}>—</span>
                  )}
                </div>
              </div>

              <div style={s.row}>
                <button
                  style={s.btnGhost}
                  onClick={() => setTaskStatus(selectedTask.id, "pending")}
                >
                  pending
                </button>
                <button
                  style={s.btnGhost}
                  onClick={() => setTaskStatus(selectedTask.id, "in_progress")}
                >
                  in_progress
                </button>
                <button
                  style={s.btnGhost}
                  onClick={() => setTaskStatus(selectedTask.id, "completed")}
                >
                  completed
                </button>
              </div>

              <button
                style={{ ...s.btnGhost, borderColor: "red" }}
                onClick={() => onDeleteTask(selectedTask.id)}
              >
                Delete Task
              </button>
            </div>
          </div>
        </div>
      )}

      {openAdd && (
        <div style={s.modalOverlay} onClick={closeAddModal}>
          <div style={s.modal} onClick={(e) => e.stopPropagation()}>
            <div style={s.modalHeader}>
              <div style={{ fontWeight: 900 }}>Add new task</div>
              <button style={s.btnGhost} onClick={closeAddModal}>
                Close
              </button>
            </div>

            <div style={s.modalBody}>
              <div style={{ gridColumn: "1 / -1" }}>
                <input
                  style={s.input}
                  placeholder="Title *"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div style={{ gridColumn: "1 / -1" }}>
                <textarea
                  style={s.textarea}
                  placeholder="Description (optional)"
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                />
              </div>

              <select
                style={s.select}
                value={newCategoryId}
                onChange={(e) => setNewCategoryId(e.target.value)}
              >
                <option value="">No category</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>

              <select
                style={s.select}
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
              >
                <option value="pending">pending</option>
                <option value="in_progress">in_progress</option>
                <option value="completed">completed</option>
              </select>

              <div style={{ gridColumn: "1 / -1" }}>
                <input
                  style={s.input}
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                />
              </div>

              <div style={{ gridColumn: "1 / -1" }}>
                <div style={{ fontWeight: 900, marginBottom: 6 }}>
                  Tag people
                </div>

                <div style={s.ddWrap} ref={ddRef}>
                  <input
                    style={s.input}
                    placeholder="Type 1–2 letters of name/email…"
                    value={userQuery}
                    onChange={(e) => {
                      setUserQuery(e.target.value);
                      setShowDD(true);
                    }}
                    onFocus={() => setShowDD(true)}
                  />

                  {showDD && userResults.length > 0 && (
                    <div style={s.dropdown}>
                      {userResults.map((u) => (
                        <div
                          key={u.id}
                          style={s.ddItem}
                          onClick={() => pickUser(u)}
                        >
                          <b>{u.name}</b>{" "}
                          <span style={s.muted}>({u.email})</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div style={{ marginTop: 10, ...s.row }}>
                  {pickedAssignees.map((p) => (
                    <span key={p.id} style={s.pill}>
                      @{p.name}
                      <button
                        style={{ ...s.btnGhost, padding: "2px 8px" }}
                        onClick={() => removePicked(p.id)}
                      >
                        x
                      </button>
                    </span>
                  ))}
                  {pickedAssignees.length === 0 && (
                    <span style={s.muted}>No assignees yet</span>
                  )}
                </div>
              </div>

              <div
                style={{
                  gridColumn: "1 / -1",
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: 10,
                }}
              >
                <button style={s.btnGhost} onClick={closeAddModal}>
                  Cancel
                </button>
                <button style={s.btn} onClick={onAddTask}>
                  Create
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
