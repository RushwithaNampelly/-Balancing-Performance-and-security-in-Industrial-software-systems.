import SystemNavbar from "../components/SystemNavbar";
import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const SystemDashboard: React.FC = () => {
  const role = localStorage.getItem("role") || "OPERATOR";

  const [cpu, setCpu] = useState(30);
  const [memory, setMemory] = useState(45);
  const [latency, setLatency] = useState(180);
  const [alert, setAlert] = useState("");

  const [chartData, setChartData] = useState<any[]>([]);

  // 🔄 AUTO-UPDATING DATA
  useEffect(() => {
    const interval = setInterval(() => {
      const newCpu = Math.floor(Math.random() * 60) + 20;
      const newMemory = Math.floor(Math.random() * 50) + 30;
      const newLatency = Math.floor(Math.random() * 150) + 100;

      setCpu(newCpu);
      setMemory(newMemory);
      setLatency(newLatency);

      setChartData((prev) => [
        ...prev.slice(-9),
        {
          time: new Date().toLocaleTimeString(),
          cpu: newCpu,
          memory: newMemory,
          latency: newLatency,
        },
      ]);

      // 🚨 ALERT
      if (newCpu > 75) {
        setAlert("⚠️ High CPU usage detected!");
      } else {
        setAlert("");
      }
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <SystemNavbar />

      <div className="px-10 py-8">

        {/* HEADER */}
        <h1 className="text-3xl font-semibold mb-6">
          System Dashboard
        </h1>

        {/* ALERT PANEL */}
        {alert && (
          <div className="mb-6 p-4 rounded-xl bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300">
            {alert}
          </div>
        )}

        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">

          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow">
            <p className="text-sm text-slate-500 mb-1">System Status</p>
            <p className="text-xl font-semibold text-green-500">ACTIVE</p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow">
            <p className="text-sm text-slate-500 mb-1">Security Mode</p>
            <p className="text-xl font-semibold">Balanced</p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow">
            <p className="text-sm text-slate-500 mb-1">CPU Load</p>
            <p className="text-xl font-semibold">{cpu}%</p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow">
            <p className="text-sm text-slate-500 mb-1">Latency</p>
            <p className="text-xl font-semibold">{latency} ms</p>
          </div>

        </div>

        {/* CHARTS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* CPU CHART */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow">
            <h3 className="font-semibold mb-4">CPU Usage (%)</h3>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={chartData}>
                <XAxis dataKey="time" hide />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="cpu" stroke="#6366f1" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* MEMORY CHART */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow">
            <h3 className="font-semibold mb-4">Memory Usage (%)</h3>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={chartData}>
                <XAxis dataKey="time" hide />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="memory" stroke="#22c55e" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* LATENCY CHART */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow">
            <h3 className="font-semibold mb-4">Latency (ms)</h3>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={chartData}>
                <XAxis dataKey="time" hide />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="latency" stroke="#f59e0b" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

        </div>

        {/* ADMIN CONTROLS */}
        {role === "ADMIN" && (
          <div className="mt-10 bg-white dark:bg-slate-900 p-6 rounded-xl shadow">
            <h2 className="text-xl font-semibold mb-4">
              Admin Controls
            </h2>

            <div className="flex gap-4">
              <button className="px-5 py-2 bg-green-600 text-white rounded-lg">
                Performance
              </button>
              <button className="px-5 py-2 bg-yellow-500 text-white rounded-lg">
                Balanced
              </button>
              <button className="px-5 py-2 bg-red-600 text-white rounded-lg">
                Secure
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default SystemDashboard;
