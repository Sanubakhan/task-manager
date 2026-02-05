import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:3000/api/tasks";

const App = () => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Pending");
  const [editingId, setEditingId] = useState(null);

  const fetchTasks = async () => {
    const res = await axios.get(API_URL, {
      withCredentials: true,
    });
    setTasks(res.data);
  };

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setStatus("Pending");
    setEditingId(null);
  };

  const addTask = async () => {
    if (!title.trim()) return;
    await axios.post(API_URL, { title, description, status });
    resetForm();
    fetchTasks();
  };

  const updateTask = async () => {
    if (!editingId || !title.trim()) return;
    await axios.put(`${API_URL}/${editingId}`, {
      title,
      description,
      status,
    });
    resetForm();
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    fetchTasks();
  };

  const startEdit = (task) => {
    setEditingId(task._id);
    setTitle(task.title || "");
    setDescription(task.description || "");
    setStatus(task.status || "Pending");
  };

  useEffect(() => {
    let ignore = false;

    const loadTasks = async () => {
      if (!ignore) {
        await fetchTasks();
      }
    };

    loadTasks();

    return () => {
      ignore = true;
    };
  }, []);

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-white to-slate-100 px-4 py-10">
      <div className="mx-auto w-full max-w-3xl rounded-2xl border border-slate-200 bg-white/90 shadow-lg backdrop-blur">
        <div className="px-6 pt-6 pb-4 border-b border-slate-100">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-slate-900">
                Task Manager
              </h1>
              <p className="text-sm text-slate-500 mt-1">
                Create tasks with title, description, and status.
              </p>
            </div>
            <div className="rounded-full bg-slate-900 text-white text-xs px-3 py-1">
              {tasks.length} task{tasks.length !== 1 ? "s" : ""}
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid gap-4">
            <div className="grid gap-2">
              <label className="text-sm font-medium text-slate-700">
                Title
              </label>
              <input
                type="text"
                placeholder="e.g. Finish the report"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-900/20"
              />
            </div>

            <div className="grid gap-2">
              <label className="text-sm font-medium text-slate-700">
                Description
              </label>
              <textarea
                placeholder="Add details about the task..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-900/20"
              />
            </div>

            <div className="grid gap-2">
              <label className="text-sm font-medium text-slate-700">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-900/20"
              >
                <option value="Pending">Pending</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              {editingId ? (
                <>
                  <button
                    onClick={updateTask}
                    className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-slate-800"
                  >
                    Update Task
                  </button>
                  <button
                    onClick={resetForm}
                    className="rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <button
                  onClick={addTask}
                  disabled={!title.trim()}
                  className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Add Task
                </button>
              )}
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-slate-900 mb-3">
              All Tasks
            </h2>
            {tasks.length === 0 ? (
              <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50 px-4 py-10 text-center text-sm text-slate-500">
                No tasks yet. Add your first task above.
              </div>
            ) : (
              <ul className="space-y-3">
                {tasks.map((task) => (
                  <li
                    key={task._id}
                    className="rounded-xl border border-slate-100 bg-white p-4 shadow-sm"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-base font-semibold text-slate-900">
                            {task.title}
                          </h3>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                              task.status === "Completed"
                                ? "bg-emerald-100 text-emerald-700"
                                : "bg-amber-100 text-amber-700"
                            }`}
                          >
                            {task.status || "Pending"}
                          </span>
                        </div>
                        {task.description ? (
                          <p className="mt-1 text-sm text-slate-600">
                            {task.description}
                          </p>
                        ) : (
                          <p className="mt-1 text-sm text-slate-400">
                            No description provided.
                          </p>
                        )}
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => startEdit(task)}
                          className="rounded-md border border-slate-200 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => deleteTask(task._id)}
                          className="rounded-md border border-red-200 px-3 py-1.5 text-sm text-red-600 hover:bg-red-50"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
