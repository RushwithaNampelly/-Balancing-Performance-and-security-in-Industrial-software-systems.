import { useEffect, useState } from "react";
import AdminNavbar from "../components/AdminNavbar";
import { apiFetch } from "../api/apiFetch";

type Log = {
  time: string;
  api: string;
  latency: number;
  mode: string;
};

const AdminMonitoring: React.FC = () => {
  const [logs, setLogs] = useState<Log[]>([]);
  const [filterMode, setFilterMode] = useState("ALL");
  const [activeMode, setActiveMode] = useState("UNKNOWN");

  // 🔹 Fetch CURRENT security mode (real integration)
  const fetchCurrentMode = () => {
    apiFetch("http://localhost:8080/api/admin/security/mode")
      .then(res => res.text())
      .then(setActiveMode)
      .catch(() => {});
  };

  // 🔹 Fetch performance logs
  const fetchLogs = () => {
    const url =
      filterMode === "ALL"
        ? "http://localhost:8080/api/performance/all"
        : `http://localhost:8080/api/performance/mode/${filterMode}`;

    apiFetch(url)
      .then(res => res.json())
      .then((data) => {
        if (!Array.isArray(data)) return;

        const formatted: Log[] = data
          .slice(-8)
          .reverse()
          .map((l: any) => ({
            time: new Date(l.timestamp).toLocaleTimeString(),
            api: l.apiName,
            latency: l.responseTime,
            mode: l.securityMode,
          }));

        setLogs(formatted);
      })
      .catch(() => {});
  };

  // 🔁 Live refresh
  useEffect(() => {
    fetchCurrentMode();
    fetchLogs();

    const interval = setInterval(() => {
      fetchCurrentMode();
      fetchLogs();
    }, 3000);

    return () => clearInterval(interval);
  }, [filterMode]);

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950
      text-slate-900 dark:text-slate-100">

      <AdminNavbar />

      <div className="max-w-6xl mx-auto px-8 py-10 space-y-8">

        {/* HEADER */}
        <div>
          <h1 className="text-3xl font-semibold">System Monitoring</h1>
          <p className="text-slate-500 dark:text-slate-400">
            Live performance & security behavior
          </p>
        </div>

        {/* CURRENT MODE (REAL) */}
        <div className="bg-white dark:bg-slate-900 rounded-xl p-6 shadow">
          <p className="text-sm text-slate-500 mb-1">
            Active Security Mode
          </p>
          <p
            className={`text-xl font-semibold ${
              activeMode === "SECURE"
                ? "text-red-600"
                : activeMode === "BALANCED"
                ? "text-yellow-600"
                : "text-green-600"
            }`}
          >
            {activeMode}
          </p>

          {/* FILTER */}
          <div className="mt-4 flex gap-3">
            {["ALL", "PERFORMANCE", "BALANCED", "SECURE"].map(m => (
              <button
                key={m}
                onClick={() => setFilterMode(m)}
                className={`px-4 py-1 rounded text-sm ${
                  filterMode === m
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-200 dark:bg-slate-800"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        {/* LOG TABLE */}
        <div className="bg-white dark:bg-slate-900 rounded-xl p-6 shadow">
          <h2 className="text-xl font-semibold mb-4">
            API Performance Logs
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-slate-500 border-b">
                  <th className="py-2">Time</th>
                  <th>API</th>
                  <th>Latency (ms)</th>
                  <th>Mode</th>
                </tr>
              </thead>
              <tbody>
                {logs.map((log, i) => (
                  <tr key={i} className="border-b last:border-0">
                    <td className="py-2">{log.time}</td>
                    <td>{log.api}</td>
                    <td
                      className={
                        log.latency > 200
                          ? "text-red-600 font-medium"
                          : "text-green-600 font-medium"
                      }
                    >
                      {log.latency}
                    </td>
                    <td>{log.mode}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {logs.length === 0 && (
              <p className="text-center text-slate-500 py-6">
                No logs available
              </p>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminMonitoring;
