import { useState } from "react";

export default function TaskModal({ task, onSave, onClose }) {
  const [title, setTitle] = useState(task.title || "");
  const [dueDate, setDueDate] = useState(task.dueDate || "");
  const [status, setStatus] = useState(task.status || "pending");

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40">
      <div className="w-full max-w-sm rounded bg-white p-6">
        <h3 className="mb-4 text-lg font-semibold">
          {task.id ? "Edit Task" : "New Task"}
        </h3>

        <input
          className="mb-3 w-full rounded border px-3 py-2"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="date"
          className="mb-3 w-full rounded border px-3 py-2"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        <select
          className="mb-4 w-full rounded border px-3 py-2"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="pending">Pending</option>
          <option value="done">Done</option>
        </select>

        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="rounded border px-4 py-2">
            Cancel
          </button>
          <button
            disabled={!title || !dueDate}
            onClick={() => onSave({ ...task, title, dueDate, status })}
            className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
