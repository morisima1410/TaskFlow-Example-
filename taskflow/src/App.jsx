
import React, { useState } from "react";
import {
  LayoutDashboard,
  CheckSquare,
  KanbanSquare,
  CalendarDays,
  ChartNoAxesCombined,
  Settings,
  Search,
  Bell,
  Plus,
  Menu,
  X,
  Clock,
  CircleCheck,
  ListTodo,
  AlertCircle,
  MoreHorizontal,
  ArrowUpRight,
  Briefcase,
  GraduationCap,
  User,
  Trash2,
  Pencil,
} from "lucide-react";
import "./App.css";

const initialTasks = [
  {
    id: 1,
    title: "Design Landing Page",
    category: "Work",
    priority: "High",
    status: "In Progress",
    date: "2026-12-19",
  },
  {
    id: 2,
    title: "Complete React Project",
    category: "Study",
    priority: "Medium",
    status: "To Do",
    date: "2026-12-20",
  },
  {
    id: 3,
    title: "Prepare Project Report",
    category: "Work",
    priority: "High",
    status: "Completed",
    date: "2026-12-18",
  },
  {
    id: 4,
    title: "Learn JavaScript",
    category: "Study",
    priority: "Low",
    status: "To Do",
    date: "2026-12-22",
  },
  {
    id: 5,
    title: "Update Portfolio",
    category: "Personal",
    priority: "Medium",
    status: "In Progress",
    date: "2026-12-21",
  },
];

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [tasks, setTasks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("taskflow_tasks")) || initialTasks;
    } catch {
      return initialTasks;
    }
  });
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [form, setForm] = useState({
    title: "",
    category: "Work",
    priority: "Medium",
    status: "To Do",
    date: "",
  });

  const saveTasks = (updated) => {
    setTasks(updated);
    localStorage.setItem("taskflow_tasks", JSON.stringify(updated));
  };

  const completed = tasks.filter(t => t.status === "Completed").length;
  const pending = tasks.filter(t => t.status === "To Do").length;
  const progress = tasks.filter(t => t.status === "In Progress").length;
  const overdue = tasks.filter(
    t => t.status !== "Completed" && t.date && t.date < new Date().toISOString().slice(0, 10)
  ).length;

  const filteredTasks = tasks.filter(t =>
    t.title.toLowerCase().includes(search.toLowerCase())
  );

  const navigation = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "My Tasks", icon: CheckSquare },
    { name: "Kanban Board", icon: KanbanSquare },
    { name: "Calendar", icon: CalendarDays },
    { name: "Analytics", icon: ChartNoAxesCombined },
    { name: "Settings", icon: Settings },
  ];

  const openAddModal = () => {
    setEditingId(null);
    setForm({
      title: "",
      category: "Work",
      priority: "Medium",
      status: "To Do",
      date: "",
    });
    setShowModal(true);
  };

  const openEditModal = (task) => {
    setEditingId(task.id);
    setForm({ ...task });
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title.trim()) return;

    if (editingId !== null) {
      saveTasks(tasks.map(t =>
        t.id === editingId ? { ...form, id: editingId } : t
      ));
    } else {
      saveTasks([...tasks, { ...form, id: Date.now() }]);
    }

    setShowModal(false);
  };

  const deleteTask = (id) => {
    if (window.confirm("Delete this task?")) {
      saveTasks(tasks.filter(t => t.id !== id));
    }
  };

  const updateStatus = (id, status) => {
    saveTasks(tasks.map(t => t.id === id ? { ...t, status } : t));
  };

  const TaskItem = ({ task }) => (
    <div className="task-item">
      <div className="task-info">
        <span className={`task-dot ${task.status.replace(" ", "-").toLowerCase()}`}></span>
        <div>
          <h4>{task.title}</h4>
          <p>{task.category} · {task.date || "No deadline"}</p>
        </div>
      </div>

      <span className={`priority ${task.priority.toLowerCase()}`}>
        {task.priority}
      </span>

      <span className={`status ${task.status.replace(" ", "-").toLowerCase()}`}>
        {task.status}
      </span>

      <div className="task-actions">
        <button onClick={() => openEditModal(task)} title="Edit">
          <Pencil size={15} />
        </button>
        <button onClick={() => deleteTask(task.id)} title="Delete">
          <Trash2 size={15} />
        </button>
      </div>
    </div>
  );

  const TaskList = ({ items }) => (
    <div className="task-list">
      {items.length ? items.map(task => (
        <TaskItem key={task.id} task={task} />
      )) : <p className="empty">No tasks found.</p>}
    </div>
  );

  const renderContent = () => {
    switch (activePage) {
      case "Dashboard":
        return (
          <>
            <div className="welcome">
              <div>
                <h1>Good morning! 👋</h1>
                <p>Here's what's happening with your projects today.</p>
              </div>
              <button className="primary-btn" onClick={openAddModal}>
                <Plus size={18} /> Add New Task
              </button>
            </div>

            <div className="stats-grid">
              <Stat icon={ListTodo} label="Total Tasks" value={tasks.length} color="purple" />
              <Stat icon={CircleCheck} label="Completed" value={completed} color="green" />
              <Stat icon={Clock} label="In Progress" value={progress} color="orange" />
              <Stat icon={AlertCircle} label="Overdue" value={overdue} color="red" />
            </div>

            <div className="dashboard-grid">
              <div className="panel recent-panel">
                <div className="panel-header">
                  <div>
                    <h3>Recent Tasks</h3>
                    <p>Keep track of your latest activities</p>
                  </div>
                  <button className="text-btn" onClick={() => setActivePage("My Tasks")}>
                    View All <ArrowUpRight size={15} />
                  </button>
                </div>
                <TaskList items={tasks.slice(0, 5)} />
              </div>

              <div className="panel progress-panel">
                <h3>Task Overview</h3>
                <p>Your productivity summary</p>

                <div className="progress-circle"
                  style={{ "--progress": `${tasks.length ? completed / tasks.length * 100 : 0}%` }}>
                  <div>
                    <strong>{tasks.length ? Math.round(completed / tasks.length * 100) : 0}%</strong>
                    <span>Completed</span>
                  </div>
                </div>

                <div className="legend">
                  <span><i className="green-bg"></i> Completed ({completed})</span>
                  <span><i className="orange-bg"></i> In Progress ({progress})</span>
                  <span><i className="purple-bg"></i> To Do ({pending})</span>
                </div>
              </div>
            </div>
          </>
        );

      case "My Tasks":
        return (
          <>
            <div className="page-heading">
              <div><h1>My Tasks</h1><p>Manage all your tasks in one place.</p></div>
              <button className="primary-btn" onClick={openAddModal}><Plus size={18} /> Add Task</button>
            </div>
            <div className="panel">
              <TaskList items={filteredTasks} />
            </div>
          </>
        );

      case "Kanban Board":
        return (
          <>
            <div className="page-heading">
              <div><h1>Kanban Board</h1><p>Track tasks through different stages.</p></div>
              <button className="primary-btn" onClick={openAddModal}><Plus size={18} /> Add Task</button>
            </div>
            <div className="kanban-grid">
              {["To Do", "In Progress", "Completed"].map(status => (
                <div className="kanban-column" key={status}>
                  <h3>{status} <span>{tasks.filter(t => t.status === status).length}</span></h3>
                  {tasks.filter(t => t.status === status).map(task => (
                    <div className="kanban-card" key={task.id}>
                      <span className={`priority ${task.priority.toLowerCase()}`}>{task.priority}</span>
                      <h4>{task.title}</h4>
                      <p>{task.category} · {task.date || "No deadline"}</p>
                      <select value={task.status} onChange={e => updateStatus(task.id, e.target.value)}>
                        <option>To Do</option>
                        <option>In Progress</option>
                        <option>Completed</option>
                      </select>
                      <div className="task-actions">
                        <button onClick={() => openEditModal(task)}><Pencil size={15}/></button>
                        <button onClick={() => deleteTask(task.id)}><Trash2 size={15}/></button>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </>
        );

      case "Calendar":
        return (
          <>
            <div className="page-heading">
              <div><h1>Task Calendar</h1><p>View your upcoming deadlines.</p></div>
              <button className="primary-btn" onClick={openAddModal}><Plus size={18}/> Add Task</button>
            </div>
            <div className="panel">
              <TaskList items={[...tasks].filter(t => t.date).sort((a,b) => a.date.localeCompare(b.date))} />
            </div>
          </>
        );

      case "Analytics":
        return (
          <>
            <div className="page-heading">
              <div><h1>Analytics</h1><p>Understand your productivity.</p></div>
            </div>
            <div className="stats-grid">
              <Stat icon={ListTodo} label="Total Tasks" value={tasks.length} color="purple"/>
              <Stat icon={CircleCheck} label="Completed" value={completed} color="green"/>
              <Stat icon={Clock} label="In Progress" value={progress} color="orange"/>
              <Stat icon={AlertCircle} label="Pending" value={pending} color="red"/>
            </div>
            <div className="panel analytics-panel">
              <h3>Task Status Distribution</h3>
              {[
                { label: "Completed", count: completed, color: "#24b47e" },
                { label: "In Progress", count: progress, color: "#f5a623" },
                { label: "To Do", count: pending, color: "#8064ed" },
              ].map(item => (
                <div className="bar-row" key={item.label}>
                  <div className="bar-label"><span>{item.label}</span><b>{item.count}</b></div>
                  <div className="bar-track">
                    <div className="bar-fill" style={{
                      width: `${tasks.length ? item.count / tasks.length * 100 : 0}%`,
                      background: item.color
                    }}></div>
                  </div>
                </div>
              ))}
            </div>
          </>
        );

      case "Settings":
        return (
          <>
            <div className="page-heading">
              <div><h1>Settings</h1><p>Manage your workspace preferences.</p></div>
            </div>
            <div className="panel settings-panel">
              <h3>Profile Settings</h3>
              <div className="profile-avatar"><User size={30}/></div>
              <h3>TaskFlow User</h3>
              <p>Personal Workspace</p>
              <button className="primary-btn" onClick={() => {
                if(window.confirm("Clear all tasks?")) saveTasks([]);
              }}>Clear All Tasks</button>
            </div>
          </>
        );
    }
  };

  return (
    <div className="app-layout">
      <aside className={`sidebar ${mobileMenu ? "show-sidebar" : ""}`}>
        <div className="brand">
          <div className="brand-icon"><CheckSquare size={23}/></div>
          <span>Task<span className="brand-purple">Flow</span></span>
          <button className="close-menu" onClick={() => setMobileMenu(false)}><X/></button>
        </div>

        <p className="nav-label">MENU</p>
        <nav>
          {navigation.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.name}
                className={`nav-item ${activePage === item.name ? "active" : ""}`}
                onClick={() => { setActivePage(item.name); setMobileMenu(false); }}
              >
                <Icon size={19}/>
                <span>{item.name}</span>
                {item.name === "My Tasks" && <small>{tasks.length}</small>}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <Briefcase size={22}/>
            <h4>Stay Productive!</h4>
            <p>Organize your work and achieve your goals.</p>
          </div>
          <div className="user-profile">
            <div className="avatar">S</div>
            <div><b>My Workspace</b><p>Free Plan</p></div>
            <MoreHorizontal size={20}/>
          </div>
        </div>
      </aside>

      {mobileMenu && <div className="overlay" onClick={() => setMobileMenu(false)}></div>}

      <main className="main-content">
        <header className="topbar">
          <button className="mobile-toggle" onClick={() => setMobileMenu(true)}><Menu/></button>
          <div className="breadcrumb">Workspace <span>/</span> <b>{activePage}</b></div>
          <div className="topbar-right">
            <div className="search-box">
              <Search size={17}/>
              <input placeholder="Search tasks..." value={search} onChange={e => setSearch(e.target.value)}/>
            </div>
            <button className="notification"><Bell size={19}/></button>
            <div className="top-avatar">S</div>
          </div>
        </header>

        <section className="content-area">
          {renderContent()}
        </section>

        <footer className="footer">© 2026 TaskFlow. Made for better productivity.</footer>
      </main>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="task-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-heading">
              <div>
                <h2>{editingId ? "Edit Task" : "Create New Task"}</h2>
                <p>Fill in the details below.</p>
              </div>
              <button onClick={() => setShowModal(false)}><X/></button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>Task Title</label>
              <input
                required
                placeholder="Enter task title..."
                value={form.title}
                onChange={e => setForm({...form, title:e.target.value})}
              />

              <label>Category</label>
              <select value={form.category} onChange={e => setForm({...form, category:e.target.value})}>
                <option>Work</option>
                <option>Study</option>
                <option>Personal</option>
              </select>

              <label>Priority</label>
              <select value={form.priority} onChange={e => setForm({...form, priority:e.target.value})}>
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>

              <label>Status</label>
              <select value={form.status} onChange={e => setForm({...form, status:e.target.value})}>
                <option>To Do</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>

              <label>Deadline</label>
              <input type="date" value={form.date} onChange={e => setForm({...form,date:e.target.value})}/>

              <div className="modal-actions">
                <button type="button" className="cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="primary-btn">{editingId ? "Save Changes" : "Create Task"}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function Stat({ icon: Icon, label, value, color }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}><Icon size={21}/></div>
      <div><p>{label}</p><h2>{value}</h2></div>
      <ArrowUpRight className="stat-arrow" size={19}/>
    </div>
  );
}

export default App;
