import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useEffect, useState } from "react";
import { apiFetch } from "../api/apiFetch";

const PerformanceChart: React.FC = () => {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    const fetchPerformance = () => {
      apiFetch("http://localhost:8080/api/performance/all")
        .then(res => res.json())
        .then((logs) => {
          if (!logs || logs.length === 0) return;

          const formatted = logs.slice(-10).map((log: any) => ({
            time: new Date(log.timestamp).toLocaleTimeString(),

            // real backend values
            performance: log.responseTime,
            security:
              log.securityMode === "SECURE" ? 80 :
              log.securityMode === "BALANCED" ? 50 : 20
          }));

          setData(formatted);
        })
        .catch(() => {});
    };

    fetchPerformance();
    const interval = setInterval(fetchPerformance, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <ResponsiveContainer width="100%" height={320}>
      <LineChart data={data}>
        <XAxis dataKey="time" />
        <YAxis />
        <Tooltip />
        <Line
          dataKey="performance"
          stroke="#2563EB"
          strokeWidth={2}
          name="Response Time (ms)"
        />
        <Line
          dataKey="security"
          stroke="#DC2626"
          strokeWidth={2}
          name="Security Load"
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default PerformanceChart;
