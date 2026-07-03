import TodoItem from "./TodoItem";

function TodoList({ todos, deleteTodo, toggleTodo, editTodo }) {
  return (
    <div className="mt-10">
      {/* Judul */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            📌 Daftar Tugas
          </h2>
          <p className="text-gray-500 text-sm">
            Kelola semua aktivitasmu di sini.
          </p>
        </div>

        <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-semibold">
          {todos.length} Task
        </span>
      </div>

      {/* Jika tidak ada task */}
      {todos.length === 0 ? (
        <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-2xl p-10 text-center">
          <h3 className="text-xl font-semibold text-gray-500">
            📭 Belum ada tugas
          </h3>

          <p className="text-gray-400 mt-2">
            Tambahkan tugas pertamamu di atas.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              deleteTodo={deleteTodo}
              toggleTodo={toggleTodo}
              editTodo={editTodo}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default TodoList;