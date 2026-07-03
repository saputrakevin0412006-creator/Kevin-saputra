import { useState } from "react";

function TodoItem({ todo, deleteTodo, toggleTodo, editTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(todo.text);

  const handleSave = () => {
    if (newText.trim() === "") return;

    editTodo(todo.id, newText);
    setIsEditing(false);
  };

  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 p-5">
      <div className="flex items-center justify-between">

        {/* Kiri */}
        <div className="flex items-center gap-4 flex-1">

          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => toggleTodo(todo.id)}
            className="w-6 h-6 accent-blue-600 cursor-pointer"
          />

          {isEditing ? (
            <input
              type="text"
              value={newText}
              onChange={(e) => setNewText(e.target.value)}
              className="flex-1 border-2 border-blue-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          ) : (
            <div>
              <h3
                className={`text-lg font-semibold ${
                  todo.completed
                    ? "line-through text-gray-400"
                    : "text-gray-800"
                }`}
              >
                {todo.text}
              </h3>

              <p className="text-sm text-gray-500">
                {todo.completed ? "✅ Selesai" : "⏳ Belum selesai"}
              </p>
            </div>
          )}
        </div>

        {/* Kanan */}
        <div className="flex gap-2 ml-5">

          {isEditing ? (
            <>
              <button
                onClick={handleSave}
                className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-xl transition-all duration-300"
              >
                💾 Save
              </button>

              <button
                onClick={() => {
                  setIsEditing(false);
                  setNewText(todo.text);
                }}
                className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-xl transition-all duration-300"
              >
                ❌ Cancel
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setIsEditing(true)}
                className="bg-yellow-400 hover:bg-yellow-500 text-white px-4 py-2 rounded-xl shadow-md transition-all duration-300 hover:scale-105"
              >
                ✏️ Edit
              </button>

              <button
                onClick={() => deleteTodo(todo.id)}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl shadow-md transition-all duration-300 hover:scale-105"
              >
                🗑️ Hapus
              </button>
            </>
          )}

        </div>

      </div>
    </div>
  );
}

export default TodoItem;