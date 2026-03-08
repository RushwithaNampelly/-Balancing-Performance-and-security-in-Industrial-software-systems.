import { useEffect, useState } from "react";
import AdminNavbar from "../components/AdminNavbar";
import { apiFetch } from "../api/apiFetch";

const AdminSettings: React.FC = () => {
  const [mode, setMode] = useState("BALANCED");
  const [alerts, setAlerts] = useState(true);
  const [refresh, setRefresh] = useState(true);
  const [saving, setSaving] = useState(false);

  // 🔐 ADMIN AUTH CHECK
  useEffect(() => {
    apiFetch("http://localhost:8080/api/admin/test").catch(() => {});
  }, []);

  // 🔄 LOAD CURRENT SECURITY MODE
  useEffect(() => {
    apiFetch("http://localhost:8080/api/admin/security/mode")
      .then(res => res.text())
      .then(currentMode => setMode(currentMode))
      .catch(() => {});
  }, []);

  // 💾 SAVE SETTINGS (SECURITY MODE ONLY IS BACKEND-DRIVEN)
  const saveSettings = () => {
    setSaving(true);

    apiFetch(
      `http://localhost:8080/api/admin/security/mode/${mode}`,
      { method: "POST" }
    )
      .then(() => {
        alert("Security mode updated successfully");
      })
      .catch(() => {
        alert("Failed to update security mode");
      })
      .finally(() => setSaving(false));
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950
      text-slate-900 dark:text-slate-100">

      <AdminNavbar />

      <div className="max-w-5xl mx-auto px-8 py-10 space-y-10">

        {/* HEADER */}
        <div>
          <h1 className="text-3xl font-semibold">System Settings</h1>
          <p className="text-slate-500 dark:text-slate-400">
            Configure security and system preferences
          </p>
        </div>

        {/* SECURITY MODE */}
        <div className="bg-white dark:bg-slate-900 rounded-xl p-6 shadow">
          <h2 className="text-xl font-semibold mb-4">
            Security Configuration
          </h2>

          <label className="block text-sm mb-2">
            Active Security Mode
          </label>

          <select
            value={mode}
            onChange={(e) => setMode(e.target.value)}
            className="w-full md:w-1/3 px-4 py-2 rounded-lg border
              dark:bg-slate-800"
          >
            <option value="PERFORMANCE">Performance</option>
            <option value="BALANCED">Balanced</option>
            <option value="SECURE">Secure</option>
          </select>

          <p className="text-xs text-slate-500 mt-2">
            Higher security may increase response time.
          </p>
        </div>

        {/* SYSTEM PREFERENCES (UI ONLY) */}
        <div className="bg-white dark:bg-slate-900 rounded-xl p-6 shadow">
          <h2 className="text-xl font-semibold mb-4">
            System Preferences
          </h2>

          <div className="space-y-4 text-sm">
            <div className="flex items-center justify-between">
              <span>Enable performance alerts</span>
              <input
                type="checkbox"
                checked={alerts}
                onChange={() => setAlerts(!alerts)}
              />
            </div>

            <div className="flex items-center justify-between">
              <span>Auto-refresh monitoring data</span>
              <input
                type="checkbox"
                checked={refresh}
                onChange={() => setRefresh(!refresh)}
              />
            </div>
          </div>
        </div>

        {/* SYSTEM INFO */}
        <div className="bg-white dark:bg-slate-900 rounded-xl p-6 shadow">
          <h2 className="text-xl font-semibold mb-4">
            System Information
          </h2>

          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <p><strong>Application:</strong> Industrial Insights</p>
            <p><strong>Version:</strong> 1.0.0</p>
            <p><strong>Environment:</strong> Production</p>
            <p><strong>Last Update:</strong> Sep 2025</p>
          </div>
        </div>

        {/* SAVE */}
        <div>
          <button
            onClick={saveSettings}
            disabled={saving}
            className="px-6 py-3 rounded-lg
              bg-indigo-600 text-white hover:bg-indigo-700
              disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save Settings"}
          </button>
        </div>

      </div>
    </div>
  );
};

export default AdminSettings;
