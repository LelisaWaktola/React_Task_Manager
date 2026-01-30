import TaskItem from "./TaskItem";

function TaskList({ tasks, deleteTask }) {
  if (tasks.length === 0) {
    return (
      <p className="text-center text-gray-400">
        No tasks yet
      </p>
    );
  }

  return (
    <ul className="space-y-2">
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          deleteTask={deleteTask}
        />
      ))}
    </ul>
  );
}

export default TaskList;
