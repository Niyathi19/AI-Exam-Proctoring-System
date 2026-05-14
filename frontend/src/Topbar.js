import React, {
  useState
} from "react";

function Topbar({
  studentName,
  examStarted
}) {

  // =========================
  // DARK MODE
  // =========================

  const [darkMode, setDarkMode] =
    useState(true);

  // =========================
  // CURRENT TIME
  // =========================

  const currentTime =
    new Date().toLocaleTimeString();

  // =========================
  // LOGOUT
  // =========================

  const handleLogout = () => {

    window.location.reload();

  };

  // =========================
  // UI
  // =========================

  return (

    <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl p-6 shadow-2xl">

      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6">

        {/* =========================
            LEFT SECTION
        ========================= */}

        <div>

          <h2 className="text-4xl font-bold text-white tracking-wide">

            AI Monitoring Dashboard

          </h2>

          <p className="text-gray-400 mt-3 text-lg">

            Real-Time Examination Surveillance Platform

          </p>

        </div>

        {/* =========================
            RIGHT SECTION
        ========================= */}

        <div className="flex flex-wrap items-center gap-4">

          {/* =========================
              LIVE STATUS
          ========================= */}

          <div className={`px-5 py-3 rounded-2xl border ${
            examStarted
              ? "bg-green-500/20 border-green-500"
              : "bg-yellow-500/20 border-yellow-500"
          }`}>

            <p className={`font-semibold ${
              examStarted
                ? "text-green-300"
                : "text-yellow-300"
            }`}>

              {examStarted
                ? "Monitoring Active"
                : "Waiting For Exam Start"}

            </p>

          </div>

          {/* =========================
              AI STATUS
          ========================= */}

          <div className="bg-blue-500/20 border border-blue-500 px-5 py-3 rounded-2xl">

            <p className="text-blue-300 font-semibold">

              AI Detection Enabled

            </p>

          </div>

          {/* =========================
              CURRENT TIME
          ========================= */}

          <div className="bg-black/30 border border-white/10 px-5 py-3 rounded-2xl">

            <p className="text-gray-300 font-medium">

              {currentTime}

            </p>

          </div>

          {/* =========================
              STUDENT PROFILE
          ========================= */}

          <div className="bg-black/30 border border-white/10 px-5 py-3 rounded-2xl">

            <p className="text-gray-400 text-sm">

              Student

            </p>

            <p className="text-white font-semibold mt-1">

              {studentName}

            </p>

          </div>

          {/* =========================
              DARK/LIGHT MODE
          ========================= */}

          <button
            onClick={() =>
              setDarkMode(!darkMode)
            }
            className="bg-black/30 hover:bg-white/10 transition-all duration-300 border border-white/10 px-5 py-3 rounded-2xl text-white font-medium"
          >

            {darkMode
              ? "Light Mode"
              : "Dark Mode"}

          </button>

          {/* =========================
              LOGOUT BUTTON
          ========================= */}

          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 transition-all duration-300 px-6 py-3 rounded-2xl text-white font-semibold shadow-xl"
          >

            Logout

          </button>

        </div>

      </div>

    </div>

  );
}

export default Topbar;