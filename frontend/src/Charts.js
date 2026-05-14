import React from "react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  LineChart,
  Line
} from "recharts";

function Charts({
  phoneCount,
  multipleFaceCount,
  noFaceCount,
  tabSwitchCount
}) {

  const data = [

    {
      name: "Phone",
      value: phoneCount
    },

    {
      name: "Multiple Faces",
      value: multipleFaceCount
    },

    {
      name: "No Face",
      value: noFaceCount
    },

    {
      name: "Tab Switch",
      value: tabSwitchCount
    }

  ];

  return (

    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">

      {/* BAR CHART */}

      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 shadow-2xl border border-white/10">

        <h2 className="text-2xl font-bold text-white mb-6">
          Violation Analytics
        </h2>

        <ResponsiveContainer width="100%" height={350}>

          <BarChart data={data}>

            <XAxis dataKey="name" />

            <YAxis />

            <Tooltip />

            <Bar dataKey="value" />

          </BarChart>

        </ResponsiveContainer>

      </div>

      {/* LINE CHART */}

      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 shadow-2xl border border-white/10">

        <h2 className="text-2xl font-bold text-white mb-6">
          Detection Trends
        </h2>

        <ResponsiveContainer width="100%" height={350}>

          <LineChart data={data}>

            <XAxis dataKey="name" />

            <YAxis />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="value"
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

    </div>

  );
}

export default Charts;