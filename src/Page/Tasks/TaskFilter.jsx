const TaskFilter = ({ onSearch }) => {
  return (
    <input
      type="text"
      placeholder="Search tasks..."
      className="input input-bordered w-full mb-4"
      onChange={(e) => onSearch(e.target.value)}
    />
  );
};

export default TaskFilter;