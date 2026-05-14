import React, {
  useRef,
  useState,
  useEffect
} from "react";

import Webcam from "react-webcam";
import axios from "axios";

import Dashboard from "./Dashboard";
import Login from "./Login";
import AdminPanel from "./AdminPanel";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import Charts from "./Charts";

import {
  ToastContainer,
  toast
} from "react-toastify";

import "react-toastify/dist/ReactToastify.css";

function App() {

  // =========================
  // LOGIN STATES
  // =========================

  const [isLoggedIn, setIsLoggedIn] =
    useState(false);

  const [studentName, setStudentName] =
    useState("");

  const [examStarted, setExamStarted] =
    useState(false);

  // =========================
  // THEME
  // =========================

  const [darkMode, setDarkMode] =
    useState(true);

  // =========================
  // AI STATES
  // =========================

  const webcamRef = useRef(null);

  const [alerts, setAlerts] =
    useState([]);

  const [activityFeed, setActivityFeed] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  const [phoneCount, setPhoneCount] =
    useState(0);

  const [
    multipleFaceCount,
    setMultipleFaceCount
  ] = useState(0);

  const [noFaceCount, setNoFaceCount] =
    useState(0);

  const [
    tabSwitchCount,
    setTabSwitchCount
  ] = useState(0);

  const [cheatingScore, setCheatingScore] =
    useState(0);

  const [confidenceScores,
    setConfidenceScores] = useState([]);

  const [screenshot, setScreenshot] =
    useState(null);

  const [timeLeft, setTimeLeft] =
    useState(7200);

  // =========================
  // AI DETECTION
  // =========================

  const runDetection = async () => {

    if (!webcamRef.current) return;

    const imageSrc =
      webcamRef.current.getScreenshot();

    if (!imageSrc) return;

    setLoading(true);

    try {

      const blob = await fetch(imageSrc)
        .then((res) => res.blob());

      const formData = new FormData();

      formData.append(
        "file",
        blob,
        "image.jpg"
      );

      const response = await axios.post(
        "http://127.0.0.1:8000/detect",
        formData
      );

      const detectedAlerts =
        response.data.alerts || [];

      setAlerts(detectedAlerts);

      setScreenshot(
        response.data.screenshot
      );

      setConfidenceScores(
        response.data.confidence_scores || []
      );

      let score = 0;

      detectedAlerts.forEach((alert) => {

        toast.error(alert);

        setActivityFeed((prev) => [

          {
            message: alert,
            time:
              new Date().toLocaleTimeString()
          },

          ...prev

        ]);

        if (
          alert.includes("Mobile")
        ) {

          setPhoneCount(
            (prev) => prev + 1
          );

          score += 30;
        }

        if (
          alert.includes("Multiple")
        ) {

          setMultipleFaceCount(
            (prev) => prev + 1
          );

          score += 25;
        }

        if (
          alert.includes("No Face")
        ) {

          setNoFaceCount(
            (prev) => prev + 1
          );

          score += 40;
        }

      });

      score += tabSwitchCount * 20;

      if (score > 100) {

        score = 100;
      }

      setCheatingScore(score);

    } catch (error) {

      console.error(error);

    }

    setLoading(false);
  };

  // =========================
  // REAL-TIME DETECTION
  // =========================

  useEffect(() => {

    if (!examStarted) return;

    const interval = setInterval(() => {

      runDetection();

    }, 3000);

    return () => clearInterval(interval);

  }, [examStarted, tabSwitchCount]);

  // =========================
  // TAB SWITCH
  // =========================

  useEffect(() => {

    const handleVisibility = () => {

      if (
        document.hidden &&
        examStarted
      ) {

        setTabSwitchCount(
          (prev) => prev + 1
        );

        toast.warning(
          "Tab Switching Detected"
        );

      }
    };

    document.addEventListener(
      "visibilitychange",
      handleVisibility
    );

    return () => {

      document.removeEventListener(
        "visibilitychange",
        handleVisibility
      );
    };

  }, [examStarted]);

  // =========================
  // FULLSCREEN DETECTION
  // =========================

  useEffect(() => {

    const handleFullscreen = () => {

      if (
        examStarted &&
        !document.fullscreenElement
      ) {

        toast.warning(
          "Fullscreen Exited"
        );

      }
    };

    document.addEventListener(
      "fullscreenchange",
      handleFullscreen
    );

    return () => {

      document.removeEventListener(
        "fullscreenchange",
        handleFullscreen
      );
    };

  }, [examStarted]);

  // =========================
  // TIMER
  // =========================

  useEffect(() => {

    if (!examStarted) return;

    const timer = setInterval(() => {

      setTimeLeft((prev) => {

        if (prev <= 1) {

          clearInterval(timer);

          toast.info(
            "Exam Finished"
          );

          return 0;
        }

        return prev - 1;

      });

    }, 1000);

    return () => clearInterval(timer);

  }, [examStarted]);

  // =========================
  // START EXAM
  // =========================

  const startExam = async () => {

    try {

      await document.documentElement.requestFullscreen();

      setExamStarted(true);

      toast.success(
        "Exam Started Successfully"
      );

    } catch (error) {

      console.error(error);

    }

  };

  // =========================
  // FORMAT TIMER
  // =========================

  const formatTime = (seconds) => {

    const hrs = Math.floor(
      seconds / 3600
    );

    const mins = Math.floor(
      (seconds % 3600) / 60
    );

    const secs = seconds % 60;

    return `${hrs
      .toString()
      .padStart(2, "0")}:${mins
      .toString()
      .padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  // =========================
  // LOGIN PAGE
  // =========================

  if (!isLoggedIn) {

    return (

      <Login
        onLogin={(name) => {

          setStudentName(name);

          setIsLoggedIn(true);

        }}
      />

    );
  }

  // =========================
  // MAIN UI
  // =========================

  return (

    <div className={`flex min-h-screen transition-all duration-500 ${
      darkMode
        ? "bg-gradient-to-br from-black via-gray-900 to-black text-white"
        : "bg-gray-100 text-black"
    }`}>

      <Sidebar />

      <div className="ml-72 w-full p-8 space-y-8">

        <Topbar
          studentName={studentName}
          examStarted={examStarted}
        />

        {/* TIMER */}

        <div className="bg-black/30 border border-white/10 px-6 py-4 rounded-2xl w-fit">

          <h3 className="text-gray-400 text-sm">
            Remaining Time
          </h3>

          <p className="text-3xl font-bold text-blue-400 mt-1">
            {formatTime(timeLeft)}
          </p>

        </div>

        {/* START BUTTON */}

        {!examStarted && (

          <button
            onClick={startExam}
            className="bg-blue-600 hover:bg-blue-700 transition-all duration-300 px-8 py-4 rounded-2xl text-xl font-semibold shadow-xl"
          >
            Start Exam
          </button>

        )}

        {/* MAIN GRID */}

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">

          {/* WEBCAM */}

          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 shadow-2xl border border-white/10">

            <h2 className="text-2xl font-bold mb-5">
              Live Monitoring
            </h2>

            <div
              className={`rounded-2xl overflow-hidden border-4 transition-all duration-300 ${
                alerts.length > 0
                  ? "border-red-500 animate-pulse"
                  : "border-green-500"
              }`}
            >

              <Webcam
                ref={webcamRef}
                screenshotFormat="image/jpeg"
                width="100%"
              />

            </div>

            {loading && (

              <p className="mt-5 text-blue-400 animate-pulse">
                Running AI Detection...
              </p>

            )}

          </div>

          {/* ALERTS */}

          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 shadow-2xl border border-white/10">

            <h2 className="text-2xl font-bold mb-5">
              Live Alerts
            </h2>

            {alerts.length === 0 ? (

              <div className="bg-green-500/20 border border-green-500 rounded-xl p-4">

                <p className="text-green-300">
                  No suspicious activity detected
                </p>

              </div>

            ) : (

              alerts.map((alert, index) => (

                <div
                  key={index}
                  className="bg-red-500/20 border border-red-500 rounded-xl p-4 mb-4 animate-pulse"
                >

                  <p className="text-red-300 text-lg">
                    {alert}
                  </p>

                </div>

              ))

            )}

          </div>

        </div>

        {/* AI CONFIDENCE */}

        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 border border-white/10">

          <h2 className="text-2xl font-bold mb-6">
            AI Confidence Scores
          </h2>

          <div className="space-y-5">

            {confidenceScores.length === 0 ? (

              <p className="text-gray-400">
                No detections available
              </p>

            ) : (

              confidenceScores.map((item, index) => (

                <div key={index}>

                  <div className="flex justify-between mb-2">

                    <p>{item.type}</p>

                    <p>
                      {item.confidence}%
                    </p>

                  </div>

                  <div className="w-full bg-gray-700 rounded-full h-4">

                    <div
                      className="bg-blue-500 h-4 rounded-full"
                      style={{
                        width:
                          `${item.confidence}%`
                      }}
                    />

                  </div>

                </div>

              ))

            )}

          </div>

        </div>

        {/* DASHBOARD */}

        <Dashboard
          phoneCount={phoneCount}
          multipleFaceCount={multipleFaceCount}
          noFaceCount={noFaceCount}
          tabSwitchCount={tabSwitchCount}
          cheatingScore={cheatingScore}
        />

        {/* CHARTS */}

        <Charts
          phoneCount={phoneCount}
          multipleFaceCount={multipleFaceCount}
          noFaceCount={noFaceCount}
          tabSwitchCount={tabSwitchCount}
        />

        {/* ACTIVITY FEED */}

        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 border border-white/10">

          <h2 className="text-2xl font-bold mb-6">
            Live Activity Feed
          </h2>

          <div className="space-y-4 max-h-[400px] overflow-y-auto">

            {activityFeed.length === 0 ? (

              <p className="text-gray-400">
                No recent activity
              </p>

            ) : (

              activityFeed.map((item, index) => (

                <div
                  key={index}
                  className="bg-black/30 border border-white/10 rounded-2xl p-4"
                >

                  <p className="text-red-300">
                    {item.time}
                  </p>

                  <p className="mt-2">
                    {item.message}
                  </p>

                </div>

              ))

            )}

          </div>

        </div>

        {/* SCREENSHOT */}

        {screenshot && (

          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 shadow-2xl border border-white/10">

            <h2 className="text-2xl font-bold mb-5">
              Suspicious Activity Capture
            </h2>

            <img
              src={`http://127.0.0.1:8000/${screenshot}`}
              alt="Suspicious Activity"
              className="rounded-2xl shadow-2xl border border-red-500"
            />

          </div>

        )}

        {/* ADMIN PANEL */}

        <AdminPanel />

      </div>

      {/* TOAST */}

      <ToastContainer />

    </div>

  );
}

export default App;