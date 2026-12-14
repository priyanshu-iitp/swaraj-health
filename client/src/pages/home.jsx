import heroImg from "../assets/hero.png";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  MapPin,
  HeartPulse,
  Stethoscope,
  Ambulance,
  Video,
  Pill,
  FlaskConical,
  ArrowRight,
  ShieldCheck,
  Clock,
  Users,
  Activity,
  Heart,
  ChevronRight,
} from "lucide-react";
import "./home.css";

const services = [
  {
    icon: Stethoscope,
    title: "Find Doctors",
    description: "Discover doctors and explore consultation options.",
    link: "/doctors",
    color: "green",
  },
  {
    icon: HeartPulse,
    title: "Find Hospitals",
    description: "Explore hospitals and healthcare facilities.",
    link: "/hospitals",
    color: "blue",
  },
  {
    icon: Ambulance,
    title: "Emergency SOS",
    description: "Quick access to emergency assistance.",
    link: "/emergency",
    color: "red",
  },
  {
    icon: Video,
    title: "Online Consultation",
    description: "Explore options for virtual doctor consultations.",
    link: "/doctors",
    color: "purple",
  },
  {
    icon: Pill,
    title: "Medicine Finder",
    description: "Find pharmacies and medicine information.",
    link: "/hospitals",
    color: "orange",
  },
  {
    icon: FlaskConical,
    title: "Lab Tests",
    description: "Explore diagnostic and laboratory services.",
    link: "/hospitals",
    color: "teal",
  },
];

function Home() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();

    navigate(`/hospitals${search.trim() ? `?q=${encodeURIComponent(search.trim())}` : ""}`);
  };

  return (
    <div className="home-page">
      {/* Hero section */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-tag">
              <Heart size={15} fill="currentColor" />
              Healthcare for Everyone
            </div>

            <h1>
              Your Health,
              <br />
              <span>Our Priority.</span>
            </h1>

            <p className="hero-description">
              Making quality healthcare accessible to everyone.
              Discover hospitals, connect with doctors, and find
              the healthcare support you need — all in one place.
            </p>

            <form className="hero-search" onSubmit={handleSearch}>
              <MapPin size={21} />
              <input
                type="text"
                placeholder="Search hospitals, locations..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <button type="submit" aria-label="Search hospitals">
                <Search size={19} />
                <span>Search</span>
              </button>
            </form>

            <div className="hero-actions">
              <Link to="/hospitals" className="primary-btn">
                Explore Hospitals <ArrowRight size={18} />
              </Link>

              <Link to="/doctors" className="secondary-btn">
                Find a Doctor
              </Link>
            </div>

            <div className="hero-trust">
              <ShieldCheck size={18} />
              <span>Accessible healthcare information for all</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-card">
              <img
                src={heroImg}
                alt="Healthcare professional"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
              <div className="hero-image-overlay">
                <div className="hero-image-icon">
                  <HeartPulse size={32} />
                </div>
                <div>
                  <strong>Care Without Barriers</strong>
                  <span>Healthcare made accessible</span>
                </div>
              </div>
            </div>

            <div className="floating-card floating-card-top">
              <div className="floating-icon green-icon">
                <Activity size={21} />
              </div>
              <div>
                <strong>Health First</strong>
                <span>Your wellbeing matters</span>
              </div>
            </div>

            <div className="floating-card floating-card-bottom">
              <div className="floating-icon blue-icon">
                <Users size={21} />
              </div>
              <div>
                <strong>Community Care</strong>
                <span>Support for everyone</span>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-decoration hero-decoration-one"></div>
        <div className="hero-decoration hero-decoration-two"></div>
      </section>

      {/* Quick information strip */}
      <section className="trust-strip">
        <div className="trust-item">
          <ShieldCheck size={25} />
          <div>
            <strong>Trusted Information</strong>
            <span>Healthcare resources</span>
          </div>
        </div>

        <div className="trust-item">
          <Clock size={25} />
          <div>
            <strong>Convenient Access</strong>
            <span>Services in one place</span>
          </div>
        </div>

        <div className="trust-item">
          <HeartPulse size={25} />
          <div>
            <strong>Inclusive Care</strong>
            <span>Healthcare for everyone</span>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="services-section">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">OUR SERVICES</span>
            <h2>Healthcare at Your Fingertips</h2>
            <p>
              Explore healthcare services designed to make your
              healthcare journey easier.
            </p>
          </div>

          <Link to="/hospitals" className="view-all-link">
            Explore services <ArrowRight size={17} />
          </Link>
        </div>

        <div className="services-grid">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <Link
                to={service.link}
                className="service-card"
                key={service.title}
              >
                <div className={`service-icon ${service.color}`}>
                  <Icon size={26} />
                </div>

                <h3>{service.title}</h3>
                <p>{service.description}</p>

                <div className="service-link">
                  Explore <ChevronRight size={17} />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Emergency section */}
      <section className="emergency-section">
        <div className="emergency-content">
          <div className="emergency-icon">
            <Ambulance size={32} />
          </div>

          <div>
            <span>NEED URGENT ASSISTANCE?</span>
            <h2>Every Second Matters.</h2>
            <p>
              Find emergency healthcare resources and assistance options
              when you need them.
            </p>
          </div>
        </div>

        <Link to="/emergency" className="emergency-button">
          Get Emergency Help <ArrowRight size={18} />
        </Link>
      </section>

      {/* AI assistant */}
      <section className="assistant-section">
        <div className="assistant-content">
          <span className="section-eyebrow">YOUR HEALTH COMPANION</span>
          <h2>Have a Health Question?</h2>
          <p>
            Explore our health information assistant for general
            health education in an accessible experience.
          </p>
          <Link to="/health-assistant" className="primary-btn">
            Explore Health Assistant <ArrowRight size={18} />
          </Link>
          <small>
            This assistant provides general information, not medical
            diagnosis or treatment.
          </small>
        </div>

        <div className="assistant-illustration">
          <div className="assistant-circle">
            <HeartPulse size={75} />
          </div>
          <div className="assistant-bubble">
            <Heart size={20} fill="currentColor" />
            Your health matters!
          </div>
        </div>
      </section>

      {/* Final call to action */}
      <section className="cta-section">
        <h2>Better Healthcare Starts Here.</h2>
        <p>
          Join us in making healthcare more accessible, inclusive,
          and convenient for every community.
        </p>
        <Link to="/register" className="cta-button">
          Get Started <ArrowRight size={18} />
        </Link>
      </section>
    </div>
  );
}

export default Home;
