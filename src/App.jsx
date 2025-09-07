import "./App.css";
import AddTask from "./AddTask";
import { useEffect, useState } from "react";
import "./assets/style.css";
import Fondo from "./Fondo";
import { createUser, createTask, getTasks, deleteTask } from "./services/api";

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [taskIndex, setTaskIndex] = useState(null);
  const username = "NadiaKoukouss";
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTasks = async () => {
      setLoading(true);
      try {
        const data = await getTasks(username);
        if (!data.todos) {
          await createUser(username);
          setTasks([]);
        } else {
          const mappedTasks = (data.todos || []).map((task) => ({
            texto: task.label,
            finished: task.is_done,
            id: task.id,
          }));
          setTasks(mappedTasks);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    loadTasks();
  }, []);

  const handleOnChange = (e) => {
    setNewTask(e.target.value);
  };
  const handleKeyDown = async (e) => {
    if (e.key === "Enter") {
      try {
        const newApiTask = await createTask(username, {
          label: newTask,
          is_done: false,
        });
        setTasks([
          ...tasks,
          {
            texto: newApiTask.label,
            finished: newApiTask.is_done,
            id: newApiTask.id,
          },
        ]);
        setNewTask("");
        e.target.value = "";
      } catch (error) {
        console.error(error);
      }
    }
  };
  const handleMouseEnter = (index) => {
    setTaskIndex(index);
  };

  const handleMouseLeave = () => {
    setTaskIndex(null);
  };

  const handleOnClick = async (indexToDelete) => {
    const taskToDelete = tasks[indexToDelete];
    try {
      await deleteTask(taskToDelete.id);
      setTasks(tasks.filter((task, index) => index !== indexToDelete));
    } catch (error) {
      console.error(error);
    }
  };
  const handleToggle = (indexToToggle) => {
    setTasks(
      tasks.map((task, index) =>
        index === indexToToggle ? { ...task, finished: !task.finished } : task
      )
    );
  };

  const handleDeleteTasks = async () => {
    try {
      for (const task of tasks) {
        await deleteTask(task.id);
      }
      setTasks([]);
    } catch (error) {
      console.error("Error deleting tasks:", error);
    }
  };

  return (
    <>
      <Fondo></Fondo>
      <AddTask
        handleOnChange={handleOnChange}
        handleKeyDown={handleKeyDown}
        tasks={tasks}
        handleMouseEnter={handleMouseEnter}
        handleMouseLeave={handleMouseLeave}
        taskIndex={taskIndex}
        handleOnClick={handleOnClick}
        handleToggle={handleToggle}
        handleDeleteTasks={handleDeleteTasks}
        loading={loading}
      ></AddTask>
    </>
  );
}

export default App;
