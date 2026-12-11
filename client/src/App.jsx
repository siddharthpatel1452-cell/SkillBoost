
import AdminDashboard from "./pages/AdminDashboard";
import { Routes, Route, useNavigate, Navigate } from "react-router-dom";
import AdminLogin from "./pages/AdminLogin";
import axios from "axios";
import { useState } from "react";
import {
  BookOpen,
  Briefcase,
  Code,
  GraduationCap,
  ArrowRight,
} from "lucide-react";

import "./App.css";

function HomePage() {
  const navigate = useNavigate();

  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    reason: "",
  });

  const [resumeFile, setResumeFile] = useState(null);
  const [loading, setLoading] = useState(false);

  // Handle text inputs
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle resume file selection
  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (!file) {
      setResumeFile(null);
      return;
    }

    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png",
    ];

    if (!allowedTypes.includes(file.type)) {
      alert("Only PDF, JPG, JPEG and PNG files are allowed.");
      e.target.value = "";
      setResumeFile(null);
      return;
    }

    const maxSize = 5 * 1024 * 1024;

    if (file.size > maxSize) {
      alert("File size must be less than 5 MB.");
      e.target.value = "";
      setResumeFile(null);
      return;
    }

    setResumeFile(file);
  };

  // Submit internship application
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!resumeFile) {
      alert("Please upload your resume.");
      return;
    }

    try {
      setLoading(true);

      const data = new FormData();

      data.append("fullName", formData.fullName);
      data.append("email", formData.email);
      data.append("phone", formData.phone);
      data.append("reason", formData.reason);
      data.append("resume", resumeFile);

      const response = await axios.post(
        "http://localhost:5000/api/applications",
        data
      );

      alert(response.data.message);

      setFormData({
        fullName: "",
        email: "",
        phone: "",
        reason: "",
      });

      setResumeFile(null);
      setShowForm(false);
    } catch (error) {
      console.error("Application Error:", error);

      alert(
        error.response?.data?.message ||
          "Application submission failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Internship application page
  if (showForm) {
    return (
      <div className="application-page">
        <button
          type="button"
          className="back-btn"
          onClick={() => setShowForm(false)}
        >
          ← Back to Internships
        </button>

        <div className="application-form">
          <h2>Internship Application</h2>
          <p>Fill in your details to apply for this internship.</p>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={formData.fullName}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              required
            />

            <div className="resume-upload">
              <label htmlFor="resume">
                Upload Resume (PDF or Image)
              </label>

              <input
                type="file"
                id="resume"
                name="resume"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={handleFileChange}
                required
              />

              {resumeFile && (
                <p>Selected file: {resumeFile.name}</p>
              )}

              <small>
                Accepted: PDF, JPG, PNG | Maximum size: 5 MB
              </small>
            </div>

            <textarea
              name="reason"
              placeholder="Why do you want this internship?"
              value={formData.reason}
              onChange={handleChange}
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? "Submitting..." : "Submit Application"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">
          <GraduationCap /> SkillBoost
        </h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#courses">Courses</a>
          <a href="#projects">Projects</a>
          <a href="#internships">Internships</a>
        </div>

        <div className="nav-buttons">
          <button className="login-btn">Login</button>
          <button className="signup-btn">Sign Up</button>

          <button
            className="signup-btn"
            onClick={() => navigate("/admin")}
          >
            Admin
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="tag">Learn • Build • Grow</span>

          <h1>
            Bridge Your Skills
            <br />
            <span>To Your Future</span>
          </h1>

          <p>
            Learn industry-ready skills, build real-world projects,
            and discover exciting internship opportunities.
            Start your career journey with SkillBridge.
          </p>

          <button
            className="explore-btn"
            onClick={() =>
              document.getElementById("courses").scrollIntoView({
                behavior: "smooth",
              })
            }
          >
            Explore Courses <ArrowRight size={18} />
          </button>
        </div>

        <div className="hero-cards">
          <div className="feature-card">
            <BookOpen size={32} />
            <h3>Learn Skills</h3>
            <p>Improve your knowledge</p>
          </div>

          <div className="feature-card">
            <Code size={32} />
            <h3>Build Projects</h3>
            <p>Gain practical experience</p>
          </div>

          <div className="feature-card">
            <Briefcase size={32} />
            <h3>Get Internships</h3>
            <p>Explore career opportunities</p>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="courses-section" id="courses">
        <div className="section-heading">
          <span>POPULAR COURSES</span>
          <h2>Explore Our Courses</h2>
          <p>
            Learn in-demand skills and prepare yourself for the future.
          </p>
        </div>

        <div className="course-container">
          <div className="course-card">
            <h3>Web Development</h3>
            <p>Learn HTML, CSS, JavaScript and React.</p>
            <button>Explore Course</button>
          </div>

          <div className="course-card">
            <h3>Python Programming</h3>
            <p>Learn Python programming from basics to advanced.</p>
            <button>Explore Course</button>
          </div>

          <div className="course-card">
            <h3>Data Science</h3>
            <p>Learn data analysis and machine learning basics.</p>
            <button>Explore Course</button>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="projects-section" id="projects">
        <div className="section-heading">
          <span>LEARN BY DOING</span>
          <h2>Build Real-World Projects</h2>
          <p>
            Apply your knowledge and gain practical experience.
          </p>
        </div>

        <div className="project-container">
          <div className="project-card">
            <div className="project-icon">💻</div>
            <h3>Portfolio Website</h3>
            <p>
              Create your own professional portfolio using HTML,
              CSS and React.
            </p>
            <span>Beginner</span>
          </div>

          <div className="project-card">
            <div className="project-icon">🛒</div>
            <h3>E-Commerce Website</h3>
            <p>
              Build an online shopping platform using the MERN Stack.
            </p>
            <span>Intermediate</span>
          </div>

          <div className="project-card">
            <div className="project-icon">🤖</div>
            <h3>AI Chat Application</h3>
            <p>
              Create an intelligent chatbot with AI integration.
            </p>
            <span>Advanced</span>
          </div>
        </div>
      </section>

      {/* Internships Section */}
      <section className="internships-section" id="internships">
        <div className="section-heading">
          <span>START YOUR CAREER</span>
          <h2>Explore Internship Opportunities</h2>
          <p>
            Gain industry experience and take your first step
            towards your dream career.
          </p>
        </div>

        <div className="internship-container">
          <div className="internship-card">
            <span className="internship-type">Remote</span>
            <h3>Frontend Developer Intern</h3>
            <p>Tech Solutions</p>

            <div className="internship-info">
              <span>💻 React.js</span>
              <span>⏳ 3 Months</span>
            </div>

            <button type="button" onClick={() => setShowForm(true)}>
              Apply Now
            </button>
          </div>

          <div className="internship-card">
            <span className="internship-type">Remote</span>
            <h3>Full Stack Developer Intern</h3>
            <p>Digital Innovations</p>

            <div className="internship-info">
              <span>🚀 MERN Stack</span>
              <span>⏳ 6 Months</span>
            </div>

            <button type="button" onClick={() => setShowForm(true)}>
              Apply Now
            </button>
          </div>

          <div className="internship-card">
            <span className="internship-type">Hybrid</span>
            <h3>Python Developer Intern</h3>
            <p>Code Technologies</p>

            <div className="internship-info">
              <span>🐍 Python</span>
              <span>⏳ 3 Months</span>
            </div>

            <button type="button" onClick={() => setShowForm(true)}>
              Apply Now
            </button>
          </div>

          <div className="internship-card">
            <span className="internship-type">Remote</span>
            <h3>Backend Developer Intern</h3>
            <p>Software Development Company</p>

            <div className="internship-info">
              <span>⚙️ Node.js</span>
              <span>🗄️ MongoDB</span>
              <span>⏳ 3 Months</span>
            </div>

            <button type="button" onClick={() => setShowForm(true)}>
              Apply Now
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

function ProtectedAdminRoute({ children }) {
  const token = localStorage.getItem("adminToken");

  return token ? children : <Navigate to="/admin-login" replace />;
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />

      <Route path="/admin-login" element={<AdminLogin />} />

      <Route
        path="/admin"
        element={
          <ProtectedAdminRoute>
            <AdminDashboard />
          </ProtectedAdminRoute>
        }
      />
    </Routes>
  );
}

export default App;
