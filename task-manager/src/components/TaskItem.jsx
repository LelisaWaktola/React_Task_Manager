function TaskItem({ task, deleteTask }) {
  return (
    <li className="flex justify-between items-center bg-gray-50 px-3 py-2 rounded-lg">
      <span>{task.text}</span>

      <button
        onClick={() => deleteTask(task.id)}
        className="text-red-500 hover:text-red-700"
      >
        ❌
      </button>
    </li>
  );
}

export default TaskItem;
