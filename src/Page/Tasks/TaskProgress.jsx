const TaskProgress = ({ progress }) => {
  return (
    <div className="mt-2">
      <progress
        className="progress progress-primary w-full"
        value={progress || 0}
        max="100"
      ></progress>

      <p className="text-xs text-right">
        {progress || 0}%
      </p>
    </div>
  );
};

export default TaskProgress;