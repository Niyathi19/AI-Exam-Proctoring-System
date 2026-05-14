import React, {
  useEffect,
  useState
} from "react";

import axios from "axios";

function AdminPanel() {

  // =========================
  // STATES
  // =========================

  const [violations, setViolations] = useState([]);

  const [filteredViolations, setFilteredViolations] = useState([]);

  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);

  const recordsPerPage = 5;

  // =========================
  // FETCH DATA
  // =========================

  const fetchViolations = async () => {

    try {

      setLoading(true);

      const response = await axios.get(
        "http://127.0.0.1:8000/violations"
      );

      const data = response.data.violations;

      setViolations(data);

      setFilteredViolations(data);

      setLoading(false);

    } catch (error) {

      console.error(error);

      setLoading(false);

    }
  };

  // =========================
  // LOAD DATA
  // =========================

  useEffect(() => {

    fetchViolations();

  }, []);

  // =========================
  // SEARCH FILTER
  // =========================

  useEffect(() => {

    const filtered = violations.filter(
      (item) =>

        item.student_name
          ?.toLowerCase()
          .includes(search.toLowerCase()) ||

        item.violation_type
          ?.toLowerCase()
          .includes(search.toLowerCase())
    );

    setFilteredViolations(filtered);

    setCurrentPage(1);

  }, [search, violations]);

  // =========================
  // PAGINATION
  // =========================

  const indexOfLastRecord =
    currentPage * recordsPerPage;

  const indexOfFirstRecord =
    indexOfLastRecord - recordsPerPage;

  const currentRecords =
    filteredViolations.slice(
      indexOfFirstRecord,
      indexOfLastRecord
    );

  const totalPages = Math.ceil(
    filteredViolations.length /
    recordsPerPage
  );

  // =========================
  // CLEAR DATABASE
  // =========================

  const clearViolations = async () => {

    try {

      await axios.delete(
        "http://127.0.0.1:8000/clear-violations"
      );

      fetchViolations();

    } catch (error) {

      console.error(error);

    }
  };

  // =========================
  // TOTAL STATS
  // =========================

  const totalViolations =
    violations.length;

  const highRiskCount =
    violations.filter(
      (item) =>
        item.cheating_score >= 70
    ).length;

  // =========================
  // UI
  // =========================

  return (

    <div className="mt-12 bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl p-8 shadow-2xl overflow-hidden">

      {/* =========================
          TOP HEADER
      ========================= */}

      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6 mb-8">

        <div>

          <h2 className="text-4xl font-bold text-white">
            Admin Dashboard
          </h2>

          <p className="text-gray-400 mt-2">
            Real-time AI examination monitoring
          </p>

        </div>

        <div className="flex flex-wrap gap-4">

          <button
            onClick={fetchViolations}
            className="bg-blue-600 hover:bg-blue-700 transition-all duration-300 px-6 py-3 rounded-2xl text-white font-semibold"
          >
            Refresh
          </button>

          <button
            onClick={clearViolations}
            className="bg-red-600 hover:bg-red-700 transition-all duration-300 px-6 py-3 rounded-2xl text-white font-semibold"
          >
            Clear Records
          </button>

        </div>

      </div>

      {/* =========================
          STATS
      ========================= */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

        <div className="bg-black/30 border border-white/10 rounded-3xl p-6">

          <h3 className="text-gray-400">
            Total Violations
          </h3>

          <p className="text-5xl font-bold text-white mt-3">
            {totalViolations}
          </p>

        </div>

        <div className="bg-black/30 border border-white/10 rounded-3xl p-6">

          <h3 className="text-gray-400">
            High Risk Cases
          </h3>

          <p className="text-5xl font-bold text-red-400 mt-3">
            {highRiskCount}
          </p>

        </div>

        <div className="bg-black/30 border border-white/10 rounded-3xl p-6">

          <h3 className="text-gray-400">
            Monitoring Status
          </h3>

          <p className="text-3xl font-bold text-green-400 mt-4">
            ACTIVE
          </p>

        </div>

      </div>

      {/* =========================
          SEARCH BAR
      ========================= */}

      <div className="mb-8">

        <input
          type="text"
          placeholder="Search student or violation..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="w-full bg-black/30 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

      </div>

      {/* =========================
          TABLE
      ========================= */}

      <div className="overflow-x-auto rounded-3xl border border-white/10">

        <table className="w-full text-left">

          <thead>

            <tr className="bg-black/40 text-gray-300 uppercase text-sm tracking-wider">

              <th className="p-5">ID</th>

              <th className="p-5">Student</th>

              <th className="p-5">Violation</th>

              <th className="p-5">Risk Score</th>

              <th className="p-5">Screenshot</th>

              <th className="p-5">Timestamp</th>

            </tr>

          </thead>

          <tbody>

            {loading ? (

              <tr>

                <td
                  colSpan="6"
                  className="text-center p-10 text-gray-400"
                >

                  Loading records...

                </td>

              </tr>

            ) : currentRecords.length === 0 ? (

              <tr>

                <td
                  colSpan="6"
                  className="text-center p-10 text-gray-400"
                >

                  No violations found

                </td>

              </tr>

            ) : (

              currentRecords.map(
                (item, index) => (

                  <tr
                    key={item.id}
                    className={`border-b border-white/10 transition-all duration-300 hover:bg-blue-500/10 ${
                      index % 2 === 0
                        ? "bg-white/5"
                        : "bg-black/20"
                    }`}
                  >

                    <td className="p-5 text-gray-300">
                      {item.id}
                    </td>

                    <td className="p-5 text-white font-semibold">
                      {item.student_name}
                    </td>

                    <td className="p-5">

                      <span className="bg-red-500/20 border border-red-500 text-red-300 px-4 py-2 rounded-xl text-sm">

                        {item.violation_type}

                      </span>

                    </td>

                    <td className="p-5">

                      <span className={`font-bold ${
                        item.cheating_score >= 70
                          ? "text-red-400"
                          : "text-yellow-300"
                      }`}>

                        {item.cheating_score}%

                      </span>

                    </td>

                    <td className="p-5">

                      {item.screenshot && (

                        <img
                          src={`http://127.0.0.1:8000/${item.screenshot}`}
                          alt="Violation"
                          className="w-40 rounded-2xl border border-white/10 shadow-xl"
                        />

                      )}

                    </td>

                    <td className="p-5 text-gray-400 text-sm">
                      {item.created_at}
                    </td>

                  </tr>

                )
              )

            )}

          </tbody>

        </table>

      </div>

      {/* =========================
          PAGINATION
      ========================= */}

      <div className="flex items-center justify-center gap-4 mt-8">

        <button
          disabled={currentPage === 1}
          onClick={() =>
            setCurrentPage(currentPage - 1)
          }
          className="bg-black/30 border border-white/10 px-5 py-3 rounded-2xl text-white disabled:opacity-40"
        >
          Previous
        </button>

        <div className="text-gray-300">

          Page {currentPage} of {totalPages || 1}

        </div>

        <button
          disabled={
            currentPage === totalPages ||
            totalPages === 0
          }
          onClick={() =>
            setCurrentPage(currentPage + 1)
          }
          className="bg-black/30 border border-white/10 px-5 py-3 rounded-2xl text-white disabled:opacity-40"
        >
          Next
        </button>

      </div>

    </div>
  );
}

export default AdminPanel;