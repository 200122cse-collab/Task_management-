import { useForm } from "react-hook-form";

const TaskForm = ({ onAddTask }) => {
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = (data) => {
    onAddTask(data);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-4 bg-base-100 shadow mb-4">

      <input
        placeholder="Title"
        className="input input-bordered w-full mb-2"
        {...register("title")}
      />

      <textarea
        placeholder="Description"
        className="textarea textarea-bordered w-full mb-2"
        {...register("description")}
      />

      {/* 📅 DEADLINE */}
      <input
        type="date"
        className="input input-bordered w-full mb-2"
        {...register("deadline")}
      />

      {/* 📊 PROGRESS */}
      <input
        type="range"
        min="0"
        max="100"
        className="range w-full mb-2"
        {...register("progress")}
      />

      <button className="btn btn-primary mt-2">Add Task</button>

    </form>
  );
};

export default TaskForm;