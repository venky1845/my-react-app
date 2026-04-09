import { useState, useEffect } from "react";

function Stopwatch() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  useEffect(() => {
    let interval;

    if (isRunning) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning]);
  const handleStart = () => setIsRunning(true);
  const handleStop = () => setIsRunning(false);
  const handleReset = () => {
    setIsRunning(false);
    setTime(0);
  };

  const formatTime = () => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;

    return (
      String(minutes).padStart(2, "0") +
      ":" +
      String(seconds).padStart(2, "0")
    );
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>⏱ Stopwatch</h1>

      <div style={styles.timeBox}>
        {formatTime()}
      </div>

      <div style={styles.buttonContainer}>
        <button style={styles.startBtn} onClick={handleStart}>
          Start
        </button>
        <button style={styles.stopBtn} onClick={handleStop}>
          Stop
        </button>
        <button style={styles.resetBtn} onClick={handleReset}>
          Reset
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "80vh",
    minWidth:"200vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#16266d",
    color:"white",
    fontFamily: "Arial, sans-serif",
  },
  title: {
    marginBottom: "20px",
  },
  timeBox: {
    fontSize: "60px",
    fontWeight: "bold",
    marginBottom: "30px",
    backgroundColor: "rgba(255,255,255,0.2)",
    padding: "20px 40px",
    borderRadius: "15px",
  },
  buttonContainer: {
    display: "flex",
    gap: "20px",
  },
  startBtn: {
    padding: "10px 20px",
    borderRadius: "25px",
    border: "none",
    cursor: "pointer",
    fontWeight: "bold",
    backgroundColor: "#4CAF50",
    color: "white",
  },
  stopBtn: {
    padding: "10px 20px",
    borderRadius: "25px",
    border: "none",
    cursor: "pointer",
    fontWeight: "bold",
    backgroundColor: "#f44336",
    color: "white",
  },
  resetBtn: {
    padding: "10px 20px",
    borderRadius: "25px",
    border: "none",
    cursor: "pointer",
    fontWeight: "bold",
    backgroundColor: "#ff9800",
    color: "white",
  },
};

export default Stopwatch;