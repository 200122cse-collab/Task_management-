const TaskNotification = ({ tasks }) => {
  tasks.forEach((task) => {
    if (task.deadline && new Date(task.deadline) < new Date()) {
      console.log("⚠️ Overdue:", task.title);
    }
  });

  return null;
};

export default TaskNotification;