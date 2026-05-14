import React from "react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";

function Dashboard({
  phoneCount,
  multipleFaceCount,
  noFaceCount,
  tabSwitchCount,
  cheatingScore
}) {

  // =========================
  // BAR CHART DATA
  // =========================

  const violationData = [

    {
      name: "Phone",
      count: phoneCount
    },

    {
      name: "Multiple Faces",
      count: multipleFaceCount
    },

    {
      name: "No Face",
      count: noFaceCount
    },

    {
      name: "Tab Switch",
      count: tabSwitchCount
    }

  ];

  // =========================
  // PIE CHART DATA
  // =========================

  const cheatingData = [

    {
      name: "Risk",
      value: cheatingScore
    },

    {
      name: "Safe",
      value: 100 - cheatingScore
    }

  ];

  const COLORS = ["#ff4d4d", "#00C49F"];

  return (

    <div style={{
      marginTop: "50px",
      background: "#1b1b1b",
      padding: "30px",
      borderRadius: "15px"
    }}>

      <h2>
        📊 AI Monitoring Dashboard
      </h2>

      {/* =========================
          BAR CHART
      ========================= */}

      <div style={{
        display: "flex",
        justifyContent: "center",
        marginTop: "40px"
      }}>

        <BarChart
          width={600}
          height={300}
          data={violationData}
        >

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="name" />

          <YAxis />

          <Tooltip />

          <Bar
            dataKey="count"
            fill="#8884d8"
          />

        </BarChart>

      </div>

      {/* =========================
          PIE CHART
      ========================= */}

      <div style={{
        display: "flex",
        justifyContent: "center",
        marginTop: "40px"
      }}>

        <PieChart width={400} height={300}>

          <Pie
            data={cheatingData}
            cx="50%"
            cy="50%"
            outerRadius={100}
            dataKey="value"
            label
          >

            {cheatingData.map((entry, index) => (

              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />

            ))}

          </Pie>

          <Tooltip />

          <Legend />

        </PieChart>

      </div>

    </div>
  );
}

export default Dashboard;