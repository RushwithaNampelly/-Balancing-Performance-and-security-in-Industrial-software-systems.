import Navbar from "../components/Navbar";
import dashboardImg from "../assets/industrial-dashboard.png";
import { Cpu, ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div
      className="min-h-screen bg-gradient-to-br
      from-indigo-100 via-slate-100 to-slate-200
      dark:from-slate-900 dark:via-slate-800 dark:to-slate-900"
    >
      <Navbar />

      {/* ================= HERO SECTION ================= */}
      <main className="max-w-7xl mx-auto px-10 py-24 animate-fade-in">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center group">

          {/* LEFT CONTENT */}
          <div>
            <h1 className="text-5xl font-semibold leading-tight mb-6
              text-indigo-950 dark:text-slate-100">
              Manufacturing & Industrial
              <br />
              Software Monitoring System
            </h1>

            <p className="text-lg leading-relaxed mb-8
              text-slate-600 dark:text-slate-300">
              A modern industrial software system designed to analyze and
              balance performance efficiency with security mechanisms in
              manufacturing environments.
            </p>

            {/* CTA */}
            <div className="flex gap-4">
              <button
                onClick={() => navigate("/login")}
                className="
                  bg-indigo-600 hover:bg-indigo-700
                  text-white px-6 py-3 rounded-lg text-sm font-medium
                  shadow-md transition
                  group-hover:scale-[1.03]
                "
              >
                Get Started
              </button>

              <button
                onClick={() =>
                  document
                    .getElementById("about")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="
                  border border-indigo-600 dark:border-slate-500
                  text-indigo-600 dark:text-slate-300
                  px-6 py-3 rounded-lg text-sm font-medium
                  transition
                  group-hover:border-indigo-400
                "
              >
                Learn More
              </button>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex justify-center">
            <div
              className="
                rounded-2xl
                overflow-hidden
                transition-all duration-500 ease-out
                hover:-translate-y-2
                hover:scale-[1.03]
                hover:shadow-2xl
                hover:ring-1 hover:ring-indigo-400/30
                dark:hover:ring-indigo-300/20
              "
            >
              <img
                src={dashboardImg}
                alt="Industrial Dashboard"
                className="w-[420px] rounded-2xl"
              />
            </div>
          </div>

        </div>
      </main>

      {/* ================= ABOUT US ================= */}
      <section
        id="about"
        className="py-24 bg-white dark:bg-slate-900"
      >
        <div className="max-w-6xl mx-auto px-10">
          <h2 className="text-4xl font-semibold mb-10
            text-indigo-950 dark:text-slate-100">
            About Us
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

            {/* CARD 1 */}
            <div
              className="
                bg-slate-50 dark:bg-slate-800
                p-8 rounded-xl
                shadow-sm
                transition-all duration-300 ease-out
                hover:-translate-y-2
                hover:shadow-xl
                hover:border hover:border-indigo-500/40
                dark:hover:border-indigo-400/30
              "
            >
              <Cpu className="h-8 w-8 text-indigo-600 mb-4" />
              <h3 className="text-xl font-medium mb-3
                text-indigo-900 dark:text-slate-200">
                Performance Engineering
              </h3>
              <p className="text-slate-600 dark:text-slate-300">
                Designed to measure, analyze, and optimize response
                times in industrial systems.
              </p>
            </div>

            {/* CARD 2 */}
            <div
              className="
                bg-slate-50 dark:bg-slate-800
                p-8 rounded-xl
                shadow-sm
                transition-all duration-300 ease-out
                hover:-translate-y-2
                hover:shadow-xl
                hover:border hover:border-indigo-500/40
                dark:hover:border-indigo-400/30
              "
            >
              <ShieldCheck className="h-8 w-8 text-indigo-600 mb-4" />
              <h3 className="text-xl font-medium mb-3
                text-indigo-900 dark:text-slate-200">
                Security-Aware Design
              </h3>
              <p className="text-slate-600 dark:text-slate-300">
                Supports dynamic security modes without sacrificing
                operational efficiency.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ================= CONTACT US ================= */}
      <section
        id="contact"
        className="py-24 bg-indigo-900 dark:bg-slate-950 text-white"
      >
        <div className="max-w-6xl mx-auto px-10">
          <h2 className="text-4xl font-semibold mb-4">
            Contact Us
          </h2>

          <p className="text-indigo-200 mb-14 max-w-3xl">
            Reach out to our industrial software team for system inquiries,
            technical discussions, or collaboration opportunities.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {[
              { label: "Project Team", value: "Industrial Software Systems Lab" },
              { label: "Email", value: "industrial.support@example.com" },
              { label: "Phone", value: "+91 9618395516" },
              { label: "Location", value: "Manufacturing Technology Center" },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur
                border border-white/20 rounded-xl p-6
                transition-all duration-300
                hover:bg-white/15 hover:-translate-y-1"
              >
                <p className="text-sm text-indigo-200 mb-1">
                  {item.label}
                </p>
                <p className="text-lg font-medium">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default Dashboard;
