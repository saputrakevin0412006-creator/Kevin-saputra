function Header({ total }) {
  return (
    <header className="bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 rounded-b-[40px] p-8 text-white shadow-xl">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-extrabold tracking-wide">
            📋 Todo List
          </h1>

          <p className="mt-2 text-blue-100">
            Organize your daily tasks efficiently 🚀
          </p>
        </div>

        <div className="bg-white/20 backdrop-blur-md rounded-2xl px-6 py-4 text-center shadow-lg">
          <p className="text-sm text-blue-100">
            Total Task
          </p>

          <h2 className="text-4xl font-bold">
            {total}
          </h2>
        </div>
      </div>
    </header>
  );
}

export default Header;