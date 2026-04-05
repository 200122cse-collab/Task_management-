import { Link } from "react-router-dom";
// import useAuth from "../../hooks/useAuth";

export default function Hero() {
  // 🔴 replace later with real auth
  const user = null;

  return (
    <div className="relative bg-gradient-to-br from-indigo-600 via-blue-600 to-purple-700 text-white overflow-hidden">

      {/* 🔵 Background glow */}
      <div className="absolute w-72 h-72 bg-purple-500 rounded-full blur-3xl opacity-30 top-[-50px] left-[-50px]"></div>
      <div className="absolute w-72 h-72 bg-blue-400 rounded-full blur-3xl opacity-30 bottom-[-50px] right-[-50px]"></div>

      <div className="relative max-w-7xl mx-auto px-4 py-28 text-center">

        {/* Badge */}
        <div className="mb-6">
          <span className="bg-white/20 px-4 py-1 rounded-full text-sm backdrop-blur-md">
            🚀 Smart Task Manager
          </span>
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
          Stay Organized <br />
          <span className="text-yellow-300">Achieve More Every Day</span>
        </h1>

        {/* Description */}
        <p className="mt-6 text-lg md:text-xl max-w-2xl mx-auto text-blue-100">
          Manage your tasks, track your progress, and boost productivity 
          with a simple and powerful task management system.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">

          {user ? (
            <>
              <Link
                to="/dashboard"
                className="btn btn-primary px-8 shadow-lg"
              >
                📊 Dashboard
              </Link>

              <Link
                to="/tasks"
                className="btn btn-outline text-white border-white px-8"
              >
                🗂 My Tasks
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/auth/register"
                className="btn bg-white text-blue-700 hover:bg-blue-100 px-8 shadow-lg"
              >
                🚀 Get Started
              </Link>

              <Link
                to="/auth/login"
                className="btn btn-outline text-white border-white px-8"
              >
                🔑 Login
              </Link>
            </>
          )}

        </div>

      </div>
    </div>
  );
}