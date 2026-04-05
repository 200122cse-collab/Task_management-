const TaskFilter = ({ onSearch }) => {
  return (
    <div className="flex items-center justify-center my-4">
      <input
        type="text"
        placeholder="Search tasks..."
        className="input input-bordered w-8/12 rounded-xl"
        onChange={(e) => onSearch(e.target.value)}
      />
    </div>
  );
};

export default TaskFilter;