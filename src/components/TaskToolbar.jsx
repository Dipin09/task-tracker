export default function TaskToolbar({
  search,
  onSearch,
  filter,
  onFilter,
  sortBy,
  onSort,
  onAdd,
}) {
  return (
    <div className="mb-4 flex flex-wrap gap-2">
      <input
        className="flex-1 rounded border px-3 py-2"
        placeholder="Search tasks..."
        value={search}
        onChange={(e) => onSearch(e.target.value)}
      />

      <select
        className="rounded border px-3 py-2"
        value={filter}
        onChange={(e) => onFilter(e.target.value)}
      >
        <option value="all">All</option>
        <option value="pending">Pending</option>
        <option value="done">Done</option>
      </select>

      <select
        className="rounded border px-3 py-2"
        value={sortBy}
        onChange={(e) => onSort(e.target.value)}
      >
        <option value="date">Date</option>
        <option value="name">Name</option>
      </select>

      <button
        onClick={onAdd}
        className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
      >
        + Add
      </button>
    </div>
  );
}
