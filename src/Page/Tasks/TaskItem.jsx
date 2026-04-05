import TaskProgress from "./TaskProgress";
import TaskDeadline from "./TaskDeadline";

const TaskItem = ({ task, onDelete }) => {
  return (
    <div className="card bg-base-100 shadow p-4">

      <h2 className="font-bold text-lg">{task.title}</h2>

      <p className="text-sm opacity-70">
        {task.description || "No description"}
      </p>

      {/* 📅 Deadline */}
      <TaskDeadline deadline={task.deadline} />

      {/* 📊 Progress */}
      <TaskProgress progress={task.progress} />

      <button
        onClick={() => onDelete(task.id)}
        className="btn btn-error btn-sm mt-3"
      >
        Delete
      </button>

    </div>
  );
};

export default TaskItem;