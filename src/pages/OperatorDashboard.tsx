import OperatorNavbar from "../components/OperatorNavbar";
import { apiFetch } from "../api/apiFetch";
import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const OperatorDashboard = () => {
  const [chartData, setChartData] = useState<any[]>([]);
  const [currentCO, setCurrentCO] = useState<number | null>(null);
  const [status, setStatus] = useState<{
    level: string;
    message: string;
  } | null>(null);

  // 🔐 AUTH CHECK (unchanged)


  // 📡 FETCH SENSOR DATA (FIXED API)
  useEffect(() => {
    const fetchSensorData = () => {
      apiFetch("http://localhost:8080/api/sensor/latest")
        .then(res => res.json())
        .then((data) => {
          if (!Array.isArray(data) || data.length === 0) return;

          const formatted = data.map((d: any) => ({
            time: new Date(d.timestamp).toLocaleTimeString(),
            cpu: d.temperature ?? 0,   // Temperature
            memory: d.humidity ?? 0,   // Humidity
            latency: d.noxLevel ?? 0,  // NOx
            co: d.coLevel ?? 0,        // CO
          }));

          setChartData(formatted);

          const latest = formatted[formatted.length - 1];
          if (latest) {
            setCurrentCO(latest.co);

            apiFetch(
              `http://localhost:8080/api/sensor/status?co=${latest.co}`
            )
              .then(res => res.json())
              .then(setStatus)
              .catch(() => {});
          }
        })
        .catch(() => {});
    };

    fetchSensorData();
    const interval = setInterval(fetchSensorData, 3000);
    return () => clearInterval(interval);
  }, []);

  const latest = chartData[chartData.length - 1];

  const pieData = latest
    ? [
        { name: "Temperature", value: latest.cpu },
        { name: "Remaining", value: 100 - latest.cpu },
      ]
    : [];

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <OperatorNavbar />

      <div className="px-10 py-8">
        <h1 className="text-3xl font-semibold mb-6">
          Operator Dashboard
        </h1>

        {/* STATUS CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Card title="Temperature" value={`${latest?.cpu ?? "--"} °C`} />
          <Card title="Humidity" value={`${latest?.memory ?? "--"} %`} />
          <Card title="CO Level" value={`${currentCO ?? "--"} ppm`} />
        </div>

        {/* STATUS MESSAGE */}
        {status && (
          <div
            className={`mb-6 p-4 rounded-xl font-semibold ${
              status.level === "SAFE"
                ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                : status.level === "WARNING"
                ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300"
                : "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300"
            }`}
          >
            <strong>Status:</strong> {status.level}
            <br />
            {status.message}
          </div>
        )}

        {/* PIE + TABLE */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow">
            <h3 className="font-semibold mb-4">
              Temperature Distribution
            </h3>
            <PieChart width={260} height={220}>
              <Pie data={pieData} dataKey="value" outerRadius={80}>
                <Cell fill="#6366f1" />
                <Cell fill="#334155" />
              </Pie>
              <Legend />
            </PieChart>
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow">
            <h3 className="font-semibold mb-4">
              Last 5 Readings
            </h3>
            <table className="w-full text-sm text-center">
              <thead>
                <tr className="border-b">
                  <th>Time</th>
                  <th>Temp</th>
                  <th>Humidity</th>
                </tr>
              </thead>
              <tbody>
                {chartData.slice(-5).map((d, i) => (
                  <tr key={i}>
                    <td>{d.time}</td>
                    <td>{d.cpu}</td>
                    <td>{d.memory}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* LINE CHARTS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {["cpu", "memory", "latency"].map((key, i) => (
            <div
              key={key}
              className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow"
            >
              <h3 className="font-semibold mb-4">
                {key.toUpperCase()}
              </h3>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={chartData}>
                  <XAxis dataKey="time" hide />
                  <YAxis />
                  <Tooltip />
                  <Line
                    dataKey={key}
                    stroke={["#6366f1", "#22c55e", "#f59e0b"][i]}
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Card = ({ title, value }: { title: string; value: string }) => (
  <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow">
    <p className="text-sm text-slate-500">{title}</p>
    <p className="text-xl font-bold">{value}</p>
  </div>
);

export default OperatorDashboard;
