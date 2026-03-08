import AdminNavbar from "../components/AdminNavbar";
import Stat from "../components/Stat";
import PerformanceChart from "../components/PerformanceChart";
import { apiFetch } from "../api/apiFetch";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const [chartData, setChartData] = useState<any[]>([]);
  const [temperature, setTemperature] = useState("--");
  const [humidity, setHumidity] = useState("--");
  const [nox, setNox] = useState("--");
  const [alert, setAlert] = useState("");

  // 🔐 SECURITY MODE
  const [securityMode, setSecurityMode] = useState("BALANCED");

  // 🔐 ADMIN AUTH CHECK
  useEffect(() => {
    apiFetch("http://localhost:8080/api/admin/test")
      .then(res => res.text())
      .then(data => console.log("Admin test:", data))
      .catch(() => {});
  }, []);

  // 🔐 FETCH SECURITY MODE
  useEffect(() => {
    apiFetch("http://localhost:8080/api/admin/security/mode")
      .then(res => res.text())
      .then(mode => setSecurityMode(mode))
      .catch(() => {});
  }, []);

  // 📡 FETCH SENSOR DATA
  useEffect(() => {
    const fetchSensorData = () => {
      apiFetch("http://localhost:8080/api/sensor/latest")
        .then(res => res.json())
        .then((data) => {
          if (!Array.isArray(data) || data.length === 0) return;

          const formatted = data.map((d: any) => ({
            time: new Date(d.timestamp).toLocaleTimeString(),
            temperature: d.temperature ?? 0,
            humidity: d.humidity ?? 0,
            nox: d.noxLevel ?? 0,
            co: d.coLevel ?? 0,
          }));

          setChartData(formatted);

          const latest = formatted[formatted.length - 1];
          if (latest) {
            setTemperature(`${latest.temperature} °C`);
            setHumidity(`${latest.humidity} %`);
            setNox(`${latest.nox}`);

            if (latest.co > 4) {
              setAlert("⚠️ High CO level detected!");
            } else {
              setAlert("");
            }
          }
        })
        .catch(() => {});
    };

    fetchSensorData();
    const interval = setInterval(fetchSensorData, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <AdminNavbar />

      <div className="px-10 py-8">
        <h1 className="text-3xl font-semibold mb-6">Admin Dashboard</h1>

        {/* ALERT */}
        {alert && (
          <div className="mb-6 p-4 bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300 rounded-xl">
            {alert}
          </div>
        )}

        {/* STATS */}
        <div className="grid md:grid-cols-4 gap-6 mb-10">
          <Stat title="System Status" value="ACTIVE" />
          <Stat title="Security Mode" value={securityMode} />
          <Stat title="Temperature" value={temperature} />
          <Stat title="Humidity" value={humidity} />
        </div>

        {/* SENSOR CHARTS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow">
            <h3 className="font-semibold mb-4">Temperature</h3>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={chartData}>
                <XAxis dataKey="time" hide />
                <YAxis />
                <Tooltip />
                <Line dataKey="temperature" stroke="#6366f1" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow">
            <h3 className="font-semibold mb-4">Humidity</h3>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={chartData}>
                <XAxis dataKey="time" hide />
                <YAxis />
                <Tooltip />
                <Line dataKey="humidity" stroke="#22c55e" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow">
            <h3 className="font-semibold mb-4">NOx Level</h3>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={chartData}>
                <XAxis dataKey="time" hide />
                <YAxis />
                <Tooltip />
                <Line dataKey="nox" stroke="#f59e0b" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* PERFORMANCE vs SECURITY */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow mb-10">
          <h3 className="font-semibold mb-4">Performance vs Security</h3>
          <PerformanceChart />
        </div>

        {/* ADMIN CONTROLS */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">Admin Controls</h2>

          <div className="flex gap-4 flex-wrap">
            <button className="px-4 py-2 rounded bg-green-600 text-white">
              Performance
            </button>

            <button className="px-4 py-2 rounded bg-yellow-500 text-white">
              Balanced
            </button>

            <button className="px-4 py-2 rounded bg-red-600 text-white">
              Secure
            </button>

            {/* CREATE USER (ADMIN ONLY) */}
            <button
              onClick={() => navigate("/admin/create-user")}
              className="px-4 py-2 rounded bg-indigo-600 text-white"
            >
              Create User
            </button>
            <button
  onClick={() => navigate("/admin/settings")}
  className="px-4 py-2 rounded bg-slate-700 text-white"
>
  Admin Settings
</button>

          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
