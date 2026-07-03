import { useState } from "react";

function TodoForm({ addTodo }) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (text.trim() === "") return;

    addTodo(text);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="mt-8">
      <div className="flex gap-4">
        <input
          type="text"
          placeholder="✍️ Tambahkan tugas baru..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="flex-1 rounded-2xl border-2 border-gray-200 bg-gray-50 px-5 py-4 text-lg text-gray-700 placeholder-gray-400 shadow-sm transition-all duration-300 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-200"
        />

        <button
          type="submit"
          className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:from-blue-700 hover:to-indigo-700 active:scale-95"
        >
          ➕ Tambah
        </button>
      </div>
    </form>
  );
}

export default TodoForm;