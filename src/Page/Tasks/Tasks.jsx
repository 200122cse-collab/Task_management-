import { useState, useEffect } from "react";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";
import TaskFilter from "./TaskFilter";

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");

  const addTask = (data) => {
    const newTask = {
      id: Date.now(),
      ...data,
      progress: Number(data.progress) || 0,
      createdAt: new Date(),
    };
    setTasks([newTask, ...tasks]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const searchTask = (text) => {
    setSearch(text);
  };

  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase())
  );

  // 🔔 Notifications
  useEffect(() => {
    tasks.forEach((task) => {
      if (task.deadline) {
        const now = new Date();
        const deadline = new Date(task.deadline);

        if (deadline < now) {
          console.log(`⚠️ Overdue: ${task.title}`);
        }
      }
    });
  }, [tasks]);

  return (
    <div className="min-h-screen bg-base-200 p-6">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold mb-4">📋 Task Manager</h1>

        <TaskForm onAddTask={addTask} />

        <h3 className='text-3xl text-center font-bold border-t-2 border-gray-500 p-5'>All Tasks Record</h3>
        <TaskFilter onSearch={searchTask} />

        <TaskList tasks={filteredTasks} onDelete={deleteTask} />

      </div>
    </div>
  );
};

export default Tasks;