import React, { useState } from "react";

function Login({ onLogin }) {

  const [name, setName] = useState("");
  const [examId, setExamId] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {

    if (!name || !examId || !password) {
      alert("Please fill all fields");
      return;
    }

    onLogin(name);
  };

  return (

    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl shadow-2xl p-10">

        <div className="text-center mb-8">

          <h1 className="text-4xl font-bold text-white tracking-wide">
            Secure Exam Portal
          </h1>

          <p className="text-gray-400 mt-3 text-sm">
            AI Powered Examination Monitoring System
          </p>

        </div>

        <div className="space-y-5">

          <div>
            <label className="block text-gray-300 mb-2 text-sm">
              Student Name
            </label>

            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-black/40 border border-gray-700 rounded-2xl px-4 py-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-gray-300 mb-2 text-sm">
              Exam ID
            </label>

            <input
              type="text"
              placeholder="Enter exam ID"
              value={examId}
              onChange={(e) => setExamId(e.target.value)}
              className="w-full bg-black/40 border border-gray-700 rounded-2xl px-4 py-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-gray-300 mb-2 text-sm">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-black/40 border border-gray-700 rounded-2xl px-4 py-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            onClick={handleLogin}
            className="w-full bg-blue-600 hover:bg-blue-700 transition-all duration-300 py-4 rounded-2xl text-white font-semibold text-lg shadow-xl"
          >
            Login
          </button>

        </div>

      </div>

    </div>
  );
}

export default Login;