import React from "react";

function Sidebar() {

  const items = [
    "Dashboard",
    "Monitoring",
    "Violations",
    "Analytics",
    "Settings"
  ];

  return (

    <div className="w-72 min-h-screen bg-black/40 border-r border-white/10 p-6 fixed left-0 top-0">

      <h1 className="text-4xl font-bold text-white mb-14">
        Proctor AI
      </h1>

      <div className="space-y-4">

        {items.map((item) => (

          <div
            key={item}
            className="bg-white/5 hover:bg-blue-600 transition-all duration-300 p-5 rounded-2xl cursor-pointer"
          >

            <p className="text-white text-lg font-medium">
              {item}
            </p>

          </div>

        ))}

      </div>

    </div>

  );
}

export default Sidebar;