import { useEffect, useState } from "react";
import OperatorNavbar from "../components/OperatorNavbar";

type Operator = {
  username: string;
  email: string;
  role: string;
  department: string;
};

const OperatorProfile = () => {
  const [operator, setOperator] = useState<Operator | null>(null);
  const [loading, setLoading] = useState(true);

  // Edit profile modal
  const [showEdit, setShowEdit] = useState(false);
  const [username, setUsername] = useState("");
  const [department, setDepartment] = useState("");

  useEffect(() => {
    const email = localStorage.getItem("email");
    if (!email) return;

    fetch(`http://localhost:8080/api/profile/${email}`)
      .then(res => res.json())
      .then(data => {
        setOperator({
          username: data.username || "Operator",
          email: data.email,
          role: data.role,
          department: data.department || "Industrial Monitoring",
        });

        setUsername(data.username || "");
        setDepartment(data.department || "");
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="p-10">Loading profile...</div>;
  }

  if (!operator) {
    return <div className="p-10 text-red-500">Profile not found</div>;
  }

  // 🔐 CHANGE PASSWORD
  const changePassword = async () => {
    const newPassword = prompt("Enter new password");
    if (!newPassword) return;

    await fetch(
      `http://localhost:8080/api/profile/change-password?email=${operator.email}&newPassword=${newPassword}`,
      { method: "PUT" }
    );

    alert("Password changed successfully");
  };

  // ✏️ UPDATE PROFILE
  const updateProfile = async () => {
    await fetch(
      `http://localhost:8080/api/profile/${operator.email}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, department }),
      }
    );

    setOperator({
      ...operator,
      username,
      department,
    });

    setShowEdit(false);
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <OperatorNavbar />

      <div className="px-10 py-8 max-w-3xl mx-auto">
        <h1 className="text-3xl font-semibold mb-6">Profile</h1>

        <div className="bg-white dark:bg-slate-900 rounded-xl shadow p-6">

          {/* HEADER */}
          <div className="flex items-center gap-6 mb-6">
            <div className="w-20 h-20 rounded-full bg-indigo-500 flex items-center justify-center text-2xl font-bold text-white">
              {operator.username.charAt(0)}
            </div>
            <div>
              <h2 className="text-xl font-semibold">{operator.username}</h2>
              <p className="text-slate-500">{operator.role}</p>
            </div>
          </div>

          {/* DETAILS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ProfileItem label="Email" value={operator.email} />
            <ProfileItem label="Department" value={operator.department} />
            <ProfileItem label="Shift" value="Night Shift" />
            <ProfileItem label="Status" value="Active" />
          </div>

          {/* ACTIONS */}
          <div className="mt-6 flex gap-4">
            <button
              onClick={() => setShowEdit(true)}
              className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"
            >
              Edit Profile
            </button>

            <button
              onClick={changePassword}
              className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-800"
            >
              Change Password
            </button>
          </div>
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

const ProfileItem = ({ label, value }: { label: string; value: string }) => (
  <div>
    <p className="text-sm text-slate-500">{label}</p>
    <p className="font-medium">{value}</p>
  </div>
);

export default OperatorProfile;
