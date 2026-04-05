import TaskProgress from "./TaskProgress";
import TaskDeadline from "./TaskDeadline";

const TaskItem = ({ task, onDelete }) => {
  return (
    <div className="card bg-base-100 shadow">

      {/* 🧠 Header */}
      <div className="card-title p-4">
        <h2 className="font-bold text-lg">{task.title}</h2>
      </div>

      {/* 📄 Body */}
      <div className="card-body p-4">
        <p className="text-sm opacity-70">
          {task.description || "No description"}
        </p>

        <TaskDeadline deadline={task.deadline} />
        <TaskProgress progress={task.progress} />
      </div>

      {/* 🔻 Footer */}
      <div className="card-actions justify-end p-4 ">
        <button
          onClick={() => onDelete(task.id)}
          className="btn btn-error btn-sm"
        >
          Delete
        </button>
      </div>

    </div>
  );
};

export default TaskItem;