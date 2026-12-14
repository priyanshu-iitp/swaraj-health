
import { useNavigate } from "react-router-dom";
import "./dashboard.css";

export default function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user") ||
    sessionStorage.getItem("user") ||
    "{}"
  );

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    navigate("/login");
  };

  const menuItems = [
    { icon: "▦", label: "Dashboard", path: "/patient/dashboard" },
    { icon: "✚", label: "Find Hospitals", path: "/hospitals" },
    { icon: "♙", label: "Find Doctors", path: "/doctors" },
    { icon: "▣", label: "My Appointments", path: "/patient/appointments" },
    { icon: "♡", label: "Medical Records", path: "/patient/records" },
    { icon: "⚙", label: "My Profile", path: "/patient/profile" },
  ];

  return (
    <div className="dashboard-layout">

      <aside className="dashboard-sidebar">
        <div className="dashboard-logo">
          <span>✚</span>
          Swaraj <strong>Health</strong>
        </div>

        <p className="sidebar-heading">MAIN MENU</p>

        <nav className="dashboard-nav">
          {menuItems.map((item) => (
            <button
              key={item.label}
              className={
                item.label === "Dashboard"
                  ? "dashboard-nav-item active"
                  : "dashboard-nav-item"
              }
              onClick={() => navigate(item.path)}
            >
              <span>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <button
            className="dashboard-nav-item logout-button"
            onClick={handleLogout}
          >
            <span>↪</span>
            Logout
          </button>
        </div>
      </aside>

      <main className="dashboard-main">

        <header className="dashboard-header">
          <div>
            <h2>Patient Dashboard</h2>
            <p>Manage your healthcare journey in one place.</p>
          </div>

          <div className="dashboard-user">
            <div className="user-avatar">
              {user.name?.charAt(0).toUpperCase() || "P"}
            </div>
            <div>
              <strong>{user.name || "Patient"}</strong>
              <span>Patient Account</span>
            </div>
          </div>
        </header>

        <section className="dashboard-welcome">
          <div>
            <span>YOUR HEALTH, OUR PRIORITY</span>
            <h1>Welcome back, {user.name?.split(" ")[0] || "Patient"}!</h1>
            <p>
              Take control of your health. Find trusted doctors,
              book appointments and access healthcare services.
            </p>
            <button onClick={() => navigate("/doctors")}>
              Find a Doctor →
            </button>
          </div>
          <div className="welcome-icon">✚</div>
        </section>

        <section className="dashboard-stats">
          <div className="stat-card">
            <span className="stat-icon">▣</span>
            <p>Upcoming Appointments</p>
            <h2>0</h2>
            <span>No appointments yet</span>
          </div>

          <div className="stat-card">
            <span className="stat-icon">♙</span>
            <p>Available Doctors</p>
            <h2>Explore</h2>
            <span>Find the right specialist</span>
          </div>

          <div className="stat-card">
            <span className="stat-icon">✚</span>
            <p>Nearby Hospitals</p>
            <h2>Explore</h2>
            <span>Find healthcare facilities</span>
          </div>

          <div className="stat-card">
            <span className="stat-icon">♡</span>
            <p>Medical Records</p>
            <h2>0</h2>
            <span>Your health information</span>
          </div>
        </section>

        <section className="dashboard-content-grid">

          <div className="dashboard-panel">
            <div className="panel-heading">
              <div>
                <h3>Upcoming Appointments</h3>
                <p>Your scheduled doctor visits</p>
              </div>
              <button onClick={() => navigate("/patient/appointments")}>
                View all →
              </button>
            </div>

            <div className="empty-appointments">
              <div>▣</div>
              <h3>No appointments yet</h3>
              <p>
                You haven't booked any appointments.
                Find a doctor to get started.
              </p>
              <button onClick={() => navigate("/doctors")}>
                Book an Appointment
              </button>
            </div>
          </div>

          <div className="dashboard-panel quick-panel">
            <h3>Quick Actions</h3>
            <p>Access important healthcare services.</p>

            <button onClick={() => navigate("/hospitals")}>
              <span>✚</span>
              <div>
                <strong>Find Hospitals</strong>
                <small>Discover nearby hospitals</small>
              </div>
              <b>→</b>
            </button>

            <button onClick={() => navigate("/doctors")}>
              <span>♙</span>
              <div>
                <strong>Find Doctors</strong>
                <small>Browse medical specialists</small>
              </div>
              <b>→</b>
            </button>

            <button onClick={() => navigate("/emergency")}>
              <span>♡</span>
              <div>
                <strong>Emergency Help</strong>
                <small>Access emergency services</small>
              </div>
              <b>→</b>
            </button>
          </div>

        </section>

        <footer className="dashboard-footer">
          © 2026 Swaraj Health. Your health, our priority.
        </footer>

      </main>
    </div>
  );
}
