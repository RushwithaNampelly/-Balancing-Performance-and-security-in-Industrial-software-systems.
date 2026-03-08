import { useEffect, useState } from "react";
import AdminNavbar from "../components/AdminNavbar";
import OperatorNavbar from "../components/OperatorNavbar";

type ProfileData = {
  username?: string;
  email: string;
  role: "ADMIN" | "OPERATOR";
  department?: string;
};

const Profile: React.FC = () => {
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);

  // Edit modal state
  const [showEdit, setShowEdit] = useState(false);
  const [username, setUsername] = useState("");
  const [department, setDepartment] = useState("");

  useEffect(() => {
    const email = localStorage.getItem("email");
    if (!email) return;

    fetch(`http://localhost:8080/api/profile/${email}`)
      .then(res => res.json())
      .then(data => {
        setProfile(data);
        setUsername(data.username || "");
        setDepartment(data.department || "");
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="p-10">Loading profile...</div>;
  }

  if (!profile) {
    return <div className="p-10 text-red-500">Profile not found</div>;
  }

  const permissions =
    profile.role === "ADMIN"
      ? [
          "View Sensor Data",
          "Change Security Mode",
          "Manage Users",
          "View Reports",
        ]
      : [
          "View Sensor Data",
          "View Reports",
          "Monitor System Status",
        ];

  // 🔹 UPDATE PROFILE API
  const updateProfile = async () => {
    await fetch(
      `http://localhost:8080/api/profile/${profile.email}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username,
          department,
        }),
      }
    );

    setProfile({
      ...profile,
      username,
      department,
    });

    setShowEdit(false);
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100">

      {/* ROLE BASED NAVBAR */}
      {profile.role === "ADMIN" ? <AdminNavbar /> : <OperatorNavbar />}

      <div className="max-w-5xl mx-auto px-8 py-16 space-y-10">

        {/* HEADER */}
        <div className="flex items-center gap-6">
          <div className="h-20 w-20 rounded-full bg-indigo-600 text-white
            flex items-center justify-center text-3xl font-semibold">
            {profile.username ? profile.username.charAt(0) : "U"}
          </div>

          <div>
            <h1 className="text-3xl font-semibold">
              {profile.username || "User"}
            </h1>
            <span className="inline-block mt-1 px-3 py-1 rounded-full
              bg-indigo-600/20 text-indigo-500 text-sm">
              {profile.role}
            </span>
          </div>
        </div>

        {/* ACCOUNT DETAILS */}
        <div className="bg-white dark:bg-slate-900 rounded-xl p-6 shadow">
          <h2 className="text-xl font-semibold mb-4">Account Details</h2>
          <div className="grid md:grid-cols-2 gap-6 text-sm">
            <p><strong>Email:</strong> {profile.email}</p>
            <p><strong>Status:</strong> Active</p>
            <p><strong>Department:</strong> {profile.department || "-"}</p>
            <p><strong>User ID:</strong> IMS-{profile.role}-1024</p>
          </div>

          {/* ACTION BUTTON */}
          <div className="mt-6">
            <button
              onClick={() => setShowEdit(true)}
              className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"
            >
              Edit Profile
            </button>
          </div>
        </div>

        {/* PERMISSIONS */}
        <div className="bg-white dark:bg-slate-900 rounded-xl p-6 shadow">
          <h2 className="text-xl font-semibold mb-4">Permissions</h2>
          <ul className="grid md:grid-cols-2 gap-3 text-sm">
            {permissions.map((p, i) => (
              <li key={i} className="flex items-center gap-2">
                <span className="text-green-500">✔</span> {p}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ✏️ EDIT PROFILE MODAL */}
      {showEdit && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl w-96">
            <h3 className="text-lg font-semibold mb-4">Edit Profile</h3>

            <input
              className="w-full border p-2 mb-3"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />

            <input
              className="w-full border p-2 mb-3"
              placeholder="Department"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
            />

            <div className="flex justify-end gap-3">
              <button onClick={() => setShowEdit(false)}>Cancel</button>
              <button
                onClick={updateProfile}
                className="bg-indigo-600 text-white px-4 py-2 rounded"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
