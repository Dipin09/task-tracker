import { useEffect, useMemo, useState } from "react";
import { mockApi } from "./mockApi";
import TaskToolbar from "./components/TaskToolbar";
import TaskList from "./components/TaskList";
import TaskModal from "./components/TaskModal";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("date");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    mockApi.getTasks().then(setTasks);
  }, []);

  useEffect(() => {
    const id = setTimeout(() => setDebouncedSearch(search), 400);
    return () => clearTimeout(id);
  }, [search]);

  const persist = async (updated) => {
    setTasks(updated);
    await mockApi.saveTasks(updated);
  };

  const filteredTasks = useMemo(() => {
    let result = [...tasks];

    if (filter !== "all") {
      result = result.filter((t) => t.status === filter);
    }

    if (debouncedSearch) {
      result = result.filter((t) =>
        t.title.toLowerCase().includes(debouncedSearch.toLowerCase())
      );
    }

    result.sort((a, b) =>
      sortBy === "name"
        ? a.title.localeCompare(b.title)
        : new Date(a.dueDate) - new Date(b.dueDate)
    );

    return result;
  }, [tasks, filter, sortBy, debouncedSearch]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-3xl rounded-lg bg-white p-6 shadow">
        <h1 className="mb-4 text-2xl font-bold">Task Tracker</h1>

        <TaskToolbar
          search={search}
          onSearch={setSearch}
          filter={filter}
          onFilter={setFilter}
          sortBy={sortBy}
          onSort={setSortBy}
          onAdd={() => setEditingTask({})}
        />

        <TaskList
          tasks={filteredTasks}
          onEdit={setEditingTask}
          onDelete={(id) => persist(tasks.filter((t) => t.id !== id))}
          onToggle={(id) =>
            persist(
              tasks.map((t) =>
                t.id === id
                  ? { ...t, status: t.status === "done" ? "pending" : "done" }
                  : t
              )
            )
          }
        />

        {editingTask && (
          <TaskModal
            task={editingTask}
            onClose={() => setEditingTask(null)}
            onSave={(task) => {
              const updated = task.id
                ? tasks.map((t) => (t.id === task.id ? task : t))
                : [...tasks, { ...task, id: crypto.randomUUID() }];

              persist(updated);
              setEditingTask(null);
            }}
          />
        )}
      </div>
    </div>
  );
}
