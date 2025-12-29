export default function TaskList({ tasks, onEdit, onDelete, onToggle }) {
  if (!tasks.length) {
    return <p className="text-gray-500">No tasks found.</p>;
  }

  return (
    <ul className="divide-y">
      {tasks.map((task) => (
        <li key={task.id} className="flex items-center justify-between py-3">
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={task.status === "done"}
              onChange={() => onToggle(task.id)}
            />

            <div>
              <p
                className={`font-medium ${
                  task.status === "done" && "line-through text-gray-400"
                }`}
              >
                {task.title}
              </p>
              <p className="text-sm text-gray-500">{task.dueDate}</p>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => onEdit(task)}
              className="text-blue-600 hover:underline"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(task.id)}
              className="text-red-600 hover:underline"
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
