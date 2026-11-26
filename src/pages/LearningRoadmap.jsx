import { useState, useEffect } from "react";
import { fetchSavedJobs } from "../utils/jobsApi";
import {
  fetchTasks,
  createTask,
  updateTask,
  removeTask,
} from "../utils/tasksApi";
import { buildTasksFromJobs } from "../utils/roadmap";
import "../styles/LearningRoadmap.css";

function LearningRoadmap() {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [newTitle, setNewTitle] = useState("");

  // Edit mode: which task is being edited, and the text in its input
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");

  // Page khulte hi backend se tasks lao (sirf ek baar)
  useEffect(() => {
    async function loadTasks() {
      try {
        const data = await fetchTasks();
        setTasks(data);
      } catch (err) {
        setMessage(err.message);
      } finally {
        setIsLoading(false);
      }
    }
    loadTasks();
  }, []);

  // Progress is calculated from the tasks array, never hardcoded
  const completedCount = tasks.filter((task) => task.completed).length;
  const totalCount = tasks.length;
  const pendingCount = totalCount - completedCount;
  const percent =
    totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  // Saved jobs ke missing skills se tasks banao
  async function handleSync() {
    setMessage("");
    const created = [];

    try {
      const jobs = await fetchSavedJobs();
      const newTasks = buildTasksFromJobs(jobs, tasks);

      if (newTasks.length === 0) {
        setMessage("No new skills to add. Save more jobs from the Job Matcher.");
        return;
      }

      // Har task backend par save karo (id backend banata hai)
      for (const t of newTasks) {
        const saved = await createTask({
          title: t.title,
          skill: t.skill || "",
          completed: false,
          source: t.source || "job",
        });
        created.push(saved);
      }
      setMessage(created.length + " new task(s) added.");
    } catch (err) {
      setMessage(err.message);
    }

    // Jitne bhi ban gaye, screen par dikhao
    if (created.length > 0) {
      setTasks([...tasks, ...created]);
    }
  }

  // Adds a task written by the user
  async function handleAdd() {
    const title = newTitle.trim();

    if (title === "") {
      setMessage("Please type a task title.");
      return;
    }

    try {
      const saved = await createTask({
        title: title,
        skill: "",
        completed: false,
        source: "manual",
      });
      setTasks([...tasks, saved]);
      setNewTitle("");
      setMessage("");
    } catch (err) {
      setMessage(err.message);
    }
  }

  // Lets the user press Enter to add a task
  function handleAddKeyDown(e) {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAdd();
    }
  }

  // Flips completed between true and false for one task
  async function toggleTask(task) {
    try {
      const saved = await updateTask(task.id, {
        title: task.title,
        skill: task.skill || "",
        completed: !task.completed,
        source: task.source,
      });
      setTasks(tasks.map((t) => (t.id === task.id ? saved : t)));
    } catch (err) {
      setMessage(err.message);
    }
  }

  // Opens edit mode for one task
  function startEdit(task) {
    setEditingId(task.id);
    setEditTitle(task.title);
  }

  // Closes edit mode without saving
  function cancelEdit() {
    setEditingId(null);
    setEditTitle("");
  }

  // Saves the new title of the task being edited
  async function saveEdit(task) {
    const title = editTitle.trim();

    if (title === "") {
      setMessage("Task title cannot be empty.");
      return;
    }

    try {
      const saved = await updateTask(task.id, {
        title: title,
        skill: task.skill || "",
        completed: task.completed,
        source: task.source,
      });
      setTasks(tasks.map((t) => (t.id === task.id ? saved : t)));
      cancelEdit();
      setMessage("");
    } catch (err) {
      setMessage(err.message);
    }
  }

  // Removes a task from the backend and from the screen
  async function handleDelete(id) {
    try {
      await removeTask(id);
      setTasks(tasks.filter((task) => task.id !== id));
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <div className="container py-4">
      {/* Page header */}
      <div className="lr-header">
        <div>
          <h2 className="lr-title">Learning Roadmap</h2>
          <p className="lr-sub">Turn your missing skills into a study plan.</p>
        </div>
        <button type="button" className="lr-btn-primary" onClick={handleSync}>
          <i className="bi bi-arrow-repeat"></i> Add tasks from saved jobs
        </button>
      </div>

      {/* Progress card */}
      <div className="lr-card lr-progress-card">
        <div className="lr-progress-top">
          <div>
            <p className="lr-label">YOUR PROGRESS</p>
            <p className="lr-progress-text">
              {completedCount} of {totalCount} tasks completed
            </p>
          </div>
          <span className="lr-percent">{percent}%</span>
        </div>

        <div
          className="lr-track"
          role="progressbar"
          aria-label="Learning progress"
          aria-valuenow={percent}
          aria-valuemin="0"
          aria-valuemax="100"
        >
          <div className="lr-fill" style={{ width: percent + "%" }}></div>
        </div>

        <div className="lr-stats">
          <span className="lr-stat lr-stat-done">
            <i className="bi bi-check-circle-fill"></i> {completedCount} completed
          </span>
          <span className="lr-stat lr-stat-pending">
            <i className="bi bi-clock"></i> {pendingCount} pending
          </span>
        </div>

        {totalCount > 0 && pendingCount === 0 && (
          <p className="lr-celebrate">
            Great work! Every task is done. Analyze another job to find new skills.
          </p>
        )}
      </div>

      {/* Add a manual task */}
      <div className="lr-card lr-add-card">
        <label htmlFor="newTask" className="lr-label">
          ADD YOUR OWN TASK
        </label>
        <div className="lr-add-row">
          <input
            id="newTask"
            type="text"
            className="lr-input"
            placeholder="e.g. Practice SQL joins"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            onKeyDown={handleAddKeyDown}
          />
          <button type="button" className="lr-btn-outline" onClick={handleAdd}>
            <i className="bi bi-plus-lg"></i> Add
          </button>
        </div>
      </div>

      {message && (
        <div className="lr-message" role="status">
          <i className="bi bi-info-circle"></i> {message}
        </div>
      )}

      {/* Task list */}
      {isLoading ? (
        <div className="text-center py-5">
          <div className="spinner-border" role="status" aria-label="Loading"></div>
        </div>
      ) : tasks.length === 0 ? (
        <div className="lr-empty">
          <div className="lr-empty-icon">
            <i className="bi bi-graph-up-arrow"></i>
          </div>
          <h5>No learning tasks yet</h5>
          <p>
            Save a job in the Job Matcher, then add its missing skills here as tasks.
          </p>
        </div>
      ) : (
        <ul className="lr-list">
          {tasks.map((task) => (
            <li
              key={task.id}
              className={task.completed ? "lr-task lr-task-done" : "lr-task"}
            >
              <input
                type="checkbox"
                className="lr-check"
                id={"task-" + task.id}
                checked={task.completed}
                onChange={() => toggleTask(task)}
              />

              {editingId === task.id ? (
                <>
                  <input
                    type="text"
                    className="lr-input lr-edit-input"
                    aria-label="Edit task title"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                  />
                  <div className="lr-task-actions">
                    <button
                      type="button"
                      className="lr-btn-save"
                      onClick={() => saveEdit(task)}
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      className="lr-btn-cancel"
                      onClick={cancelEdit}
                    >
                      Cancel
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <label htmlFor={"task-" + task.id} className="lr-task-title">
                    {task.title}
                  </label>

                  {task.skill ? (
                    <span className="lr-chip">{task.skill}</span>
                  ) : (
                    <span className="lr-chip lr-chip-custom">Custom</span>
                  )}

                  <div className="lr-task-actions">
                    <button
                      type="button"
                      className="lr-icon-btn"
                      aria-label={"Edit " + task.title}
                      onClick={() => startEdit(task)}
                    >
                      <i className="bi bi-pencil"></i>
                    </button>
                    <button
                      type="button"
                      className="lr-icon-btn lr-icon-danger"
                      aria-label={"Delete " + task.title}
                      onClick={() => handleDelete(task.id)}
                    >
                      <i className="bi bi-trash3"></i>
                    </button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default LearningRoadmap;