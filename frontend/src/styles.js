export const ui = {
  bg: "#e9e9ea",
  panel: "#f7f7f8",
  border: "#d9d9dd",
  text: "#111111",
  muted: "#6e6e73",
  blue: "#2563eb",
  red: "#ef4444",
};

export const s = {
  appRoot: {
    minHeight: "100vh",
    width: "100vw",
    background: ui.bg,
    color: ui.text,
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial",
    overflow: "hidden",
  },

  row: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    flexWrap: "wrap",
  },

  muted: {
    color: ui.muted,
    fontSize: 12,
  },

  btn: {
    background: "#181818",
    border: "none",
    borderRadius: 999,
    padding: "10px 16px",
    color: "white",
    fontWeight: 700,
    cursor: "pointer",
  },

  btnGhost: {
    background: "transparent",
    border: "1px solid #d8d8dc",
    borderRadius: 10,
    padding: "8px 12px",
    color: "#111",
    cursor: "pointer",
  },

  input: {
    width: "100%",
    background: "#fff",
    border: "1px solid #ddd",
    borderRadius: 12,
    padding: "10px 12px",
    color: "#111",
    outline: "none",
  },

  textarea: {
    width: "100%",
    minHeight: 90,
    resize: "vertical",
    background: "#fff",
    border: "1px solid #ddd",
    borderRadius: 12,
    padding: "10px 12px",
    color: "#111",
    outline: "none",
  },

  select: {
    background: "#fff",
    border: "1px solid #ddd",
    borderRadius: 10,
    padding: "10px 12px",
    color: "#111",
    outline: "none",
  },

  pill: {
    display: "inline-flex",
    gap: 6,
    alignItems: "center",
    padding: "6px 10px",
    borderRadius: 999,
    border: "1px solid #d7d7db",
    background: "#fff",
    fontSize: 12,
  },

  badge: (tone) => ({
    display: "inline-flex",
    alignItems: "center",
    padding: "6px 10px",
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 700,
    border: "1px solid #ddd",
    background:
      tone === "completed"
        ? "rgba(34,197,94,0.15)"
        : tone === "in_progress"
        ? "rgba(245,158,11,0.18)"
        : "rgba(148,163,184,0.15)",
    color: "#111",
  }),

  errorBanner: {
    margin: "12px 24px 0",
    padding: "10px 12px",
    borderRadius: 12,
    border: "1px solid rgba(239,68,68,0.35)",
    background: "rgba(239,68,68,0.08)",
    color: "#7f1d1d",
  },

  // layout
  idraftLayout: {
    display: "grid",
    gridTemplateColumns: "250px minmax(0, 1fr)",
    width: "100%",
    minHeight: "100vh",
  },

  idraftSidebar: {
    background: "#f3f3f4",
    borderRight: "1px solid #e0e0e3",
    padding: "18px 14px",
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },

  logoBlock: {
    padding: "8px 10px 20px",
  },

  logoText: {
    fontSize: 34,
    fontWeight: 800,
    letterSpacing: -1,
  },

  sideSection: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },

  sideLabel: {
    marginTop: 18,
    marginBottom: 2,
    fontSize: 12,
    fontWeight: 800,
    color: "#666",
    letterSpacing: 0.6,
  },

  sideNavItem: (active) => ({
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 14px",
    borderRadius: 16,
    background: active ? "#1a1a1a" : "transparent",
    color: active ? "#fff" : "#111",
    cursor: "pointer",
    fontWeight: 600,
    transition: "all 0.2s ease",
  }),

  sideCount: {
    fontSize: 12,
    opacity: 0.85,
  },

  idraftMain: {
    background: "#ececed",
    padding: 24,
    overflow: "auto",
    minWidth: 0,
    width: "100%",
  },

  idraftTopbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 16,
    marginBottom: 16,
  },

  greeting: {
    fontSize: 42,
    fontWeight: 800,
    lineHeight: 1,
    color: "#111",
  },

  greetingSub: {
    fontSize: 14,
    color: "#666",
    marginTop: 6,
  },

  topRightActions: {
    display: "flex",
    alignItems: "center",
    gap: 14,
  },

  createBtn: {
    background: "#191919",
    color: "#fff",
    border: "none",
    borderRadius: 999,
    padding: "13px 28px",
    fontWeight: 700,
    cursor: "pointer",
  },

  miniActions: {
    display: "flex",
    gap: 12,
    alignItems: "center",
  },

  circleBtn: {
    width: 44,
    height: 44,
    borderRadius: "50%",
    border: "none",
    background: "#fff",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 0,
  },

  avatarCircle: {
    width: 44,
    height: 44,
    borderRadius: "50%",
    background: "#111",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
  },

  searchPanel: {
    display: "flex",
    gap: 10,
    alignItems: "center",
    marginBottom: 18,
  },

  searchInputThin: {
    flex: 1,
    minWidth: 0,
    background: "#fff",
    border: "1px solid #ddd",
    borderRadius: 12,
    padding: "10px 14px",
    color: "#111",
    outline: "none",
    fontSize: 14,
  },

  selectThin: {
    padding: "8px 16px",
    borderRadius: "999px",
    border: "none",
    background: "#c6b9b9",
    color: "white",
    fontSize: 14,
    fontWeight: 600,
    cursor: "pointer",
    outline: "none",
    appearance: "none",
  },

  selectWrap:{
    position:"relative",
    display:"flex",
    alignItems:"center"
  },

  selectIcon:{
    position:"absolute",
    right:10,
    width:14,
    height:14,
    pointerEvents:"none"
  },

  // refreshBtn: {
  //   background: "#fff",
  //   border: "1px solid #ddd",
  //   borderRadius: 10,
  //   padding: "10px 14px",
  //   cursor: "pointer",
  // },

  dashboardPageGrid: {
    display: "grid",
    gridTemplateColumns: "minmax(320px, 420px) minmax(0, 1fr)",
    gap: 18,
    alignItems: "stretch",
    width: "100%",
  },

  overallCard: {
    background: "#c6b9b9",
    color: "#fff",
    borderRadius: 28,
    padding: 24,
    minHeight: 250,
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
  },

  cardTitleWhite: {
    fontSize: 20,
    fontWeight: 700,
    marginBottom: 22,
  },

  bigStatsRow: {
    display: "flex",
    gap: 32,
    marginBottom: 24,
  },

  bigStatNumber: {
    fontSize: 56,
    fontWeight: 800,
    lineHeight: 1,
  },

  bigStatText: {
    color: "#fffcfc",
    marginTop: 6,
    fontSize: 14,
  },

  miniStatGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 12,
  },

  miniStatCard: {
    background: "#fff",
    color: "#c6b9b9",
    borderRadius: 18,
    padding: 16,
    textAlign: "center",
  },

  miniStatNumber: {
    fontSize: 34,
    fontWeight: 800,
  },

  miniStatLabel: {
    fontSize: 13,
    color: "#555",
    marginTop: 6,
  },

  todayCard: {
    background: "#f7f7f7",
    borderRadius: 28,
    padding: 24,
    minHeight: 250,
    height: "100%"
  },

  cardHeaderRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: 800,
    color: "#111",
  },

  seeAllBtn: {
    border: "none",
    background: "#c6b9b9",
    padding: "8px 14px",
    borderRadius: 999,
    cursor: "pointer",
    fontWeight: 600,
  },

  todayTaskGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: 14,
    width: "100%",
  },

  todayTaskItem: (i) => ({
    borderRadius: 22,
    padding: 18,
    minHeight: 160,
    cursor: "pointer",
    background:
      i === 0 ? "#dbe8fa" :
      i === 1 ? "#ece7fb" :
      "#f7ddd5",
    color: "#111",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  }),

  priorityTag: {
    fontSize: 11,
    fontWeight: 700,
    opacity: 0.7,
  },

  todayTaskTitle: {
    fontSize: 18,
    fontWeight: 700,
    lineHeight: 1.15,
  },

  todayTaskFooter: {
    fontSize: 12,
    color: "#444",
  },

  emptyToday: {
    color: "#666",
    fontSize: 14,
  },

  processCard: {
    gridColumn: "1 / -1",
    background: "#f7f7f7",
    borderRadius: 28,
    padding: 22,
  },

  sortHint: {
    fontSize: 13,
    color: "#666",
  },

  processTaskGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: 16,
    width: "100%",
  },

  processTaskItem: {
    background: "#fff",
    borderRadius: 24,
    padding: 18,
    minHeight: 190,
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    boxShadow: "0 4px 10px rgba(0,0,0,0.03)",
  },

  processTaskTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  processTaskIcon: {
    fontSize: 20,
    color: "#333",
  },

  processDots: {
    fontSize: 24,
    lineHeight: 1,
    color: "#333",
  },

  processTaskTitle: {
    fontSize: 19,
    fontWeight: 700,
    color: "#111",
    lineHeight: 1.2,
  },

  processTaskMeta: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    color: "#666",
    fontSize: 13,
    gap: 10,
  },

  addTaskCard: {
    background: "transparent",
    border: "2px dashed #c7c7c7",
    borderRadius: 24,
    minHeight: 190,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#333",
    fontWeight: 700,
    cursor: "pointer",
  },

  emptyStateText: {
    marginTop: 14,
    color: "#666",
    fontSize: 14,
  },

  // modal
  modalOverlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.55)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    zIndex: 50,
  },

  modal: {
    width: "min(720px, 100%)",
    background: "#fff",
    border: "1px solid #ddd",
    borderRadius: 16,
    overflow: "hidden",
    color: "#111",
  },

  modalHeader: {
    padding: "12px 14px",
    borderBottom: "1px solid #e5e5e7",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  modalBody: {
    padding: 14,
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 12,
  },

  ddWrap: {
    position: "relative",
  },

  dropdown: {
    position: "absolute",
    top: "calc(100% + 6px)",
    left: 0,
    right: 0,
    zIndex: 60,
    borderRadius: 14,
    border: "1px solid #ddd",
    background: "#fff",
    overflow: "hidden",
    maxHeight: 240,
    overflowY: "auto",
  },

  ddItem: {
    padding: "10px 12px",
    cursor: "pointer",
    borderBottom: "1px solid #eee",
  },
};