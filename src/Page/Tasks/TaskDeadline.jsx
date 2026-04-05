const TaskDeadline = ({ deadline }) => {
  if (!deadline) return null;

  const isOverdue = new Date(deadline) < new Date();

  return (
    <p className={`text-xs mt-1 ${isOverdue ? "text-red-500" : "text-gray-500"}`}>
      📅 {deadline} {isOverdue && "(Overdue)"}
    </p>
  );
};

export default TaskDeadline;