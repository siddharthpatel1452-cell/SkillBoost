
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import {
  Users, Mail, Phone, FileText, RefreshCw,
  Eye, LogOut, X, Clock, CheckCircle, Trash2
} from "lucide-react";
import "../App.css";

function AdminDashboard() {
  const navigate = useNavigate();

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedApplication, setSelectedApplication] = useState(null);

  const totalApplications = applications.length;
  const pendingApplications = applications.filter(
    (app) => (app.status || "Pending") === "Pending"
  ).length;
  const reviewedApplications = applications.filter(
    (app) => app.status === "Reviewed"
  ).length;
  const acceptedApplications = applications.filter(
    (app) => app.status === "Accepted"
  ).length;

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin-login");
  };

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("adminToken");

      const response = await axios.get(
        "http://localhost:5000/api/applications",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setApplications(response.data);
    } catch (error) {
      console.error("Fetch error:", error);
      alert("Unable to load applications.");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (applicationId, status) => {
    try {
      const token = localStorage.getItem("adminToken");

      const response = await axios.patch(
        `http://localhost:5000/api/applications/${applicationId}/status`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setApplications((prev) =>
        prev.map((app) =>
          app._id === applicationId
            ? response.data.application
            : app
        )
      );

      if (selectedApplication?._id === applicationId) {
        setSelectedApplication(response.data.application);
      }
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Failed to update application status."
      );
    }
  };

  // DELETE APPLICATION
  const deleteApplication = async (applicationId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to permanently delete this application?"
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("adminToken");

      await axios.delete(
        `http://localhost:5000/api/applications/${applicationId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setApplications((prev) =>
        prev.filter((app) => app._id !== applicationId)
      );

      if (selectedApplication?._id === applicationId) {
        setSelectedApplication(null);
      }

      alert("Application deleted successfully!");
    } catch (error) {
      console.error("Delete error:", error);
      alert(
        error.response?.data?.message ||
        "Failed to delete application."
      );
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  return (
    <div className="admin-dashboard">
      <header className="admin-header">
        <div>
          <h1>SkillBoost Admin</h1>
          <p>Manage internship applications</p>
        </div>

        <div className="admin-header-actions">
          <button onClick={fetchApplications}>
            <RefreshCw size={17} />
            Refresh
          </button>

          <button onClick={handleLogout}>
            <LogOut size={17} />
            Logout
          </button>
        </div>
      </header>

      <div className="admin-stats">
        <div className="admin-stat-card">
          <Users size={28} />
          <h2>{totalApplications}</h2>
          <p>Total Applications</p>
        </div>

        <div className="admin-stat-card">
          <Clock size={28} />
          <h2>{pendingApplications}</h2>
          <p>Pending Applications</p>
        </div>

        <div className="admin-stat-card">
          <Eye size={28} />
          <h2>{reviewedApplications}</h2>
          <p>Reviewed Applications</p>
        </div>

        <div className="admin-stat-card">
          <CheckCircle size={28} />
          <h2>{acceptedApplications}</h2>
          <p>Accepted Applications</p>
        </div>
      </div>

      <section className="applications-section">
        <h2>Internship Applications</h2>

        {loading ? (
          <p>Loading applications...</p>
        ) : applications.length === 0 ? (
          <p>No applications found.</p>
        ) : (
          <div className="applications-list">
            {applications.map((application) => (
              <div
                className="admin-application-card"
                key={application._id}
              >
                <h3>{application.fullName}</h3>

                <p>
                  <Mail size={16} />
                  {application.email}
                </p>

                <p>
                  <Phone size={16} />
                  {application.phone}
                </p>

                <p>
                  <FileText size={16} />
                  <a
                    href={application.resume}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View Resume
                  </a>
                </p>

                <p>
                  <strong>Reason:</strong> {application.reason}
                </p>

                <button
                  onClick={() =>
                    setSelectedApplication(application)
                  }
                >
                  <Eye size={16} />
                  View Details
                </button>

                <button
                  className="delete-application-button"
                  onClick={() =>
                    deleteApplication(application._id)
                  }
                >
                  <Trash2 size={16} />
                  Delete Application
                </button>

                <div className="application-status">
                  <strong>Status:</strong>

                  <select
                    value={application.status || "Pending"}
                    onChange={(e) =>
                      updateStatus(
                        application._id,
                        e.target.value
                      )
                    }
                  >
                    <option value="Pending">Pending</option>
                    <option value="Reviewed">Reviewed</option>
                    <option value="Accepted">Accepted</option>
                  </select>
                </div>

                <small>
                  Applied:{" "}
                  {new Date(
                    application.createdAt
                  ).toLocaleDateString()}
                </small>
              </div>
            ))}
          </div>
        )}
      </section>

      {selectedApplication && (
        <div
          className="application-modal-overlay"
          onClick={() => setSelectedApplication(null)}
        >
          <div
            className="application-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedApplication(null)}
              aria-label="Close"
            >
              <X size={22} />
            </button>

            <h2>Application Details</h2>

            <div className="modal-details">
              <p>
                <strong>Full Name</strong>
                <span>{selectedApplication.fullName}</span>
              </p>

              <p>
                <strong>Email Address</strong>
                <span>{selectedApplication.email}</span>
              </p>

              <p>
                <strong>Phone Number</strong>
                <span>{selectedApplication.phone}</span>
              </p>

              <p>
                <strong>Application Reason</strong>
                <span>{selectedApplication.reason}</span>
              </p>

              <p>
                <strong>Application Status</strong>
                <span>
                  {selectedApplication.status || "Pending"}
                </span>
              </p>

              <p>
                <strong>Applied Date</strong>
                <span>
                  {new Date(
                    selectedApplication.createdAt
                  ).toLocaleDateString()}
                </span>
              </p>
            </div>

            <a
              className="modal-resume-button"
              href={selectedApplication.resume}
              target="_blank"
              rel="noreferrer"
            >
              <FileText size={18} />
              View Applicant Resume
            </a>

            <button
              className="modal-done-button"
              onClick={() => setSelectedApplication(null)}
            >
              Close Details
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
