import { useMemo, useState } from "react";
import {
  Activity, ArrowLeft, ArrowRight, CalendarDays, Check, ChevronDown,
  Clock3, Hospital, MapPin, Menu, Search, ShieldCheck, Stethoscope,
  UserRound, Video, X, Bell, CircleHelp, LayoutDashboard, Play, Pause,
  SkipForward, LogIn, Star, ClipboardList
} from "lucide-react";

const doctors = [
  {
    id: 1,
    name: "Dr. Nadia Rahman",
    specialty: "Cardiology",
    hospital: "Green Life Medical Center",
    location: "Dhanmondi, Dhaka",
    fee: 1000,
    rating: 4.9,
    experience: "12 years",
    next: "Today, 5:30 PM",
    initials: "NR",
    color: "lavender",
    chambers: ["Green Life Medical Center", "City Heart Chamber"]
  },
  {
    id: 2,
    name: "Dr. Farhan Ahmed",
    specialty: "Medicine",
    hospital: "Popular Diagnostic Centre",
    location: "Shyamoli, Dhaka",
    fee: 700,
    rating: 4.8,
    experience: "9 years",
    next: "Today, 6:00 PM",
    initials: "FA",
    color: "mint",
    chambers: ["Popular Diagnostic Centre"]
  },
  {
    id: 3,
    name: "Dr. Samira Islam",
    specialty: "Dermatology",
    hospital: "Ibn Sina Hospital",
    location: "Dhanmondi, Dhaka",
    fee: 800,
    rating: 4.9,
    experience: "10 years",
    next: "Tomorrow, 10:00 AM",
    initials: "SI",
    color: "peach",
    chambers: ["Ibn Sina Hospital", "Uttara Skin Care"]
  },
  {
    id: 4,
    name: "Dr. Mahmud Hasan",
    specialty: "Pediatrics",
    hospital: "Evercare Hospital",
    location: "Bashundhara, Dhaka",
    fee: 1200,
    rating: 4.7,
    experience: "15 years",
    next: "Tomorrow, 4:00 PM",
    initials: "MH",
    color: "blue",
    chambers: ["Evercare Hospital"]
  }
];

const specialties = [
  "Cardiology",
  "Medicine",
  "Dermatology",
  "Pediatrics",
  "Neurology",
  "Orthopedics"
];

function App() {
  // Page navigation
  const [page, setPage] = useState("home");
  const [pageHistory, setPageHistory] = useState([]);

  // Search and doctor selection
  const [query, setQuery] = useState("");
  const [specialty, setSpecialty] = useState("All");
  const [selectedDoctor, setSelectedDoctor] = useState(doctors[0]);

  // Booking information
  const [booking, setBooking] = useState({
    chamber: doctors[0].chambers[0],
    date: "2026-11-28",
    time: "05:30 PM",
    type: "New patient",
    name: "",
    phone: ""
  });

  // Demo patient token
  const [tokenNumber, setTokenNumber] = useState(16);
  const [token, setToken] = useState("SCQ-016");

  // Other states
  const [menuOpen, setMenuOpen] = useState(false);
  const [queuePaused, setQueuePaused] = useState(false);
  const [currentNumber, setCurrentNumber] = useState(12);
  const [showLogin, setShowLogin] = useState(false);

  // Filter doctors
  const filteredDoctors = useMemo(() => {
    return doctors.filter(d => {
      const q = query.toLowerCase();

      return (
        (specialty === "All" || d.specialty === specialty) &&
        `${d.name} ${d.specialty} ${d.hospital} ${d.location}`
          .toLowerCase()
          .includes(q)
      );
    });
  }, [query, specialty]);

  // Navigate to another page
  const go = (next) => {
    if (next !== page) {
      setPageHistory(history => [...history, page]);
    }

    setPage(next);
    setMenuOpen(false);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // Go back to previous page
  const goBack = () => {
    if (pageHistory.length === 0) {
      setPage("home");
      setMenuOpen(false);
      return;
    }

    const previousPage = pageHistory[pageHistory.length - 1];

    setPageHistory(history => history.slice(0, -1));
    setPage(previousPage);
    setMenuOpen(false);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // Select a doctor
  const chooseDoctor = (doctor) => {
    setSelectedDoctor(doctor);

    setBooking(b => ({
      ...b,
      chamber: doctor.chambers[0]
    }));

    go("doctor");
  };

  // Confirm demo booking
  const confirmBooking = (e) => {
    e.preventDefault();

    const newTokenNumber = 16;

    setTokenNumber(newTokenNumber);

    setToken(
      `SCQ-${String(newTokenNumber).padStart(3, "0")}`
    );

    setCurrentNumber(12);

    go("confirmation");
  };

  return (
    <div className="app-shell">

      <div className="demo-banner">
        <ShieldCheck size={14} />
        DEMO PROTOTYPE — Sample data only. No real appointment or payment is processed.
      </div>

      <header className="topbar">

        <button
          className="brand"
          onClick={() => go("home")}
          aria-label="SmartCare Queue home"
        >
          <span className="brand-mark">
            <Activity size={22} />
          </span>

          <span>
            <b>SmartCare</b>
            <small>QUEUE</small>
          </span>
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <button
            className={page === "home" ? "nav-active" : ""}
            onClick={() => go("home")}
          >
            Home
          </button>

          <button onClick={() => go("doctors")}>
            Find a Doctor
          </button>

          <button onClick={() => go("queue")}>
            Live Queue
          </button>

          <button onClick={() => go("how")}>
            How it works
          </button>
        </nav>

        <div className="nav-actions">
          <button
            className="login-btn"
            onClick={() => setShowLogin(true)}
          >
            <UserRound size={17} />
            Sign in
          </button>

          <button
            className="primary-btn small"
            onClick={() => go("doctors")}
          >
            Book an Appointment
            <ArrowRight size={16} />
          </button>
        </div>

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(v => !v)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

      </header>

      <main>

        {/* Global Back Button */}
        {page !== "home" && (
          <div className="container">
            <button
              className="back-link page-back-button"
              onClick={goBack}
            >
              <ArrowLeft size={17} />
              Back to previous page
            </button>
          </div>
        )}

        {page === "home" && (
          <Home
            go={go}
            query={query}
            setQuery={setQuery}
            specialty={specialty}
            setSpecialty={setSpecialty}
            doctors={filteredDoctors}
            chooseDoctor={chooseDoctor}
          />
        )}

        {page === "doctors" && (
          <Doctors
            query={query}
            setQuery={setQuery}
            specialty={specialty}
            setSpecialty={setSpecialty}
            doctors={filteredDoctors}
            chooseDoctor={chooseDoctor}
          />
        )}

        {page === "doctor" && (
          <DoctorDetail
            doctor={selectedDoctor}
            booking={booking}
            setBooking={setBooking}
            onBook={() => go("booking")}
            onBack={() => go("doctors")}
          />
        )}

        {page === "booking" && (
          <Booking
            doctor={selectedDoctor}
            booking={booking}
            setBooking={setBooking}
            onSubmit={confirmBooking}
            onBack={() => go("doctor")}
          />
        )}

        {page === "confirmation" && (
          <Confirmation
            token={token}
            doctor={selectedDoctor}
            booking={booking}
            go={go}
          />
        )}

        {page === "queue" && (
          <Queue
            token={token}
            tokenNumber={tokenNumber}
            currentNumber={currentNumber}
            paused={queuePaused}
            setPaused={setQueuePaused}
            go={go}
          />
        )}

        {page === "how" && (
          <HowItWorks go={go} />
        )}

        {page === "dashboard" && (
          <DoctorDashboard
            paused={queuePaused}
            setPaused={setQueuePaused}
            currentNumber={currentNumber}
            setCurrentNumber={setCurrentNumber}
          />
        )}

      </main>

      <footer className="footer">

        <div className="footer-main">

          <div className="footer-brand">
            <span className="brand-mark">
              <Activity size={21} />
            </span>

            <div>
              <b>SmartCare Queue</b>
              <p>Your Turn to Better Healthcare.</p>
            </div>
          </div>

          <div className="footer-note">
            A smarter way to manage appointments and waiting time.
          </div>

          <div className="footer-links">
            <button onClick={() => go("doctors")}>
              Find doctors
            </button>

            <button onClick={() => go("queue")}>
              Track queue
            </button>

            <button onClick={() => go("dashboard")}>
              Doctor demo
            </button>
          </div>

        </div>

        <div className="footer-bottom">
          <span>© 2026 PulseTech · SmartCare Queue</span>
          <span>Designed for better healthcare access</span>
        </div>

      </footer>

      {showLogin && (
        <div
          className="modal-backdrop"
          onClick={() => setShowLogin(false)}
        >
          <div
            className="modal"
            onClick={e => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setShowLogin(false)}
            >
              <X />
            </button>

            <div className="modal-icon">
              <UserRound />
            </div>

            <h2>Welcome to SmartCare</h2>

            <p>
              This is a frontend demonstration. Authentication will be
              added during the product-building phase.
            </p>

            <button
              className="primary-btn full"
              onClick={() => setShowLogin(false)}
            >
              Got it
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

function SectionTitle({ eyebrow, title, text, action }) {
  return (
    <div className="section-title">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        {text && <p>{text}</p>}
      </div>

      {action}
    </div>
  );
}

function SearchPanel({ query, setQuery, specialty, setSpecialty }) {
  return (
    <div className="search-panel">

      <label className="search-input">
        <Search size={19} />

        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Doctor name, specialty or hospital"
        />
      </label>

      <label className="select-input">
        <Stethoscope size={18} />

        <select
          value={specialty}
          onChange={e => setSpecialty(e.target.value)}
        >
          <option>All</option>
          {specialties.map(s => (
            <option key={s}>{s}</option>
          ))}
        </select>

        <ChevronDown size={15} />
      </label>

      <button
        className="primary-btn"
        onClick={() => window.dispatchEvent(new Event("search-doctors"))}
      >
        Search Doctors
        <ArrowRight size={17} />
      </button>

    </div>
  );
}

function Home({
  go,
  query,
  setQuery,
  specialty,
  setSpecialty,
  doctors,
  chooseDoctor
}) {
  return (
    <>

      <section className="hero">

        <div className="hero-content">

          <div className="hero-pill">
            <span className="pulse-dot" />
            SMARTER HEALTHCARE, LESS WAITING
          </div>

          <h1>
            Your health matters.
            <br />
            <em>Your time matters too.</em>
          </h1>

          <p>
            Find trusted doctors, book appointments, and follow your
            place in the queue — all in one simple platform.
          </p>

          <div className="hero-buttons">
            <button
              className="primary-btn"
              onClick={() => go("doctors")}
            >
              Find a Doctor
              <ArrowRight size={17} />
            </button>

            <button
              className="secondary-btn"
              onClick={() => go("how")}
            >
              <Play size={16} />
              See how it works
            </button>
          </div>

          <div className="hero-trust">
            <span>
              <ShieldCheck size={16} />
              Verified booking flow (demo)
            </span>

            <span>
              <Clock3 size={16} />
              Live queue concept
            </span>
          </div>

        </div>

        <div className="hero-visual">

          <div className="visual-glow" />

          <div className="phone-card">

            <div className="phone-top">
              <span>SMARTCARE QUEUE</span>
              <span className="live-label">
                <i />
                LIVE DEMO
              </span>
            </div>

            <div className="phone-greeting">
              Good afternoon 👋
              <small>Your next appointment</small>
            </div>

            <div className="mini-doctor">
              <div className="avatar lavender">NR</div>

              <div>
                <b>Dr. Nadia Rahman</b>
                <small>Cardiology · 5:30 PM</small>
              </div>
            </div>

            <div className="token-box">
              <small>YOUR DIGITAL TOKEN</small>
              <strong>SCQ-016</strong>

              <div>
                <span>Patients ahead</span>
                <b>04</b>
              </div>
            </div>

            <div className="queue-progress">
              <div>
                <span />
                <span />
                <span />
                <span className="muted-dot" />
              </div>

              <small>
                Estimated wait <b>32 min</b>
              </small>
            </div>

          </div>

          <div className="floating-card float-one">
            <span className="float-icon mint-bg">
              <Clock3 />
            </span>

            <div>
              <b>Queue updates</b>
              <small>Follow your turn</small>
            </div>
          </div>

          <div className="floating-card float-two">
            <span className="float-icon blue-bg">
              <CalendarDays />
            </span>

            <div>
              <b>Easy booking</b>
              <small>Choose your chamber</small>
            </div>
          </div>

        </div>

      </section>

      <section className="search-section">

        <div className="search-heading">
          <span className="eyebrow">START YOUR SEARCH</span>
          <h2>Find the right care for you</h2>
          <p>Search doctors by name, specialty, or hospital.</p>
        </div>

        <SearchPanel
          query={query}
          setQuery={setQuery}
          specialty={specialty}
          setSpecialty={setSpecialty}
        />

      </section>

      <section className="section container">

        <SectionTitle
          eyebrow="EXPLORE SPECIALTIES"
          title="Care for every need"
          text="Choose a specialty to discover available doctors."
        />

        <div className="specialty-grid">

          {specialties.slice(0, 4).map((s, i) => (
            <button
              className="specialty-card"
              key={s}
              onClick={() => {
                setSpecialty(s);
                go("doctors");
              }}
            >
              <span className={`specialty-icon spec-${i}`}>
                <Stethoscope />
              </span>

              <b>{s}</b>

              <small>
                Explore specialists
                <ArrowRight size={13} />
              </small>
            </button>
          ))}

        </div>

      </section>

      <section className="section container soft-section">

        <SectionTitle
          eyebrow="RECOMMENDED DOCTORS"
          title="Meet our specialists"
          text="Illustrative profiles for the product demonstration."
          action={
            <button
              className="text-link"
              onClick={() => go("doctors")}
            >
              View all doctors
              <ArrowRight size={15} />
            </button>
          }
        />

        <div className="doctor-grid">
          {doctors.slice(0, 3).map(d => (
            <DoctorCard
              key={d.id}
              doctor={d}
              onClick={() => chooseDoctor(d)}
            />
          ))}
        </div>

      </section>

      <section className="section container">

        <SectionTitle
          eyebrow="SIMPLE BY DESIGN"
          title="A better visit in three steps"
        />

        <div className="steps-grid">

          {[
            {
              n: "01",
              icon: Search,
              title: "Find your doctor",
              desc: "Search by specialty, hospital, or doctor name."
            },
            {
              n: "02",
              icon: CalendarDays,
              title: "Book and get a token",
              desc: "Choose a chamber and schedule, then receive a demo token."
            },
            {
              n: "03",
              icon: Activity,
              title: "Follow your queue",
              desc: "See queue progress and an estimated waiting time."
            }
          ].map(s => (
            <div className="step-card" key={s.n}>
              <span className="step-number">{s.n}</span>
              <s.icon className="step-icon" />
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}

        </div>

      </section>

      <section className="cta container">

        <div>
          <span className="eyebrow light">YOUR TIME MATTERS</span>
          <h2>Make every hospital visit more predictable.</h2>
          <p>Explore the SmartCare Queue demonstration.</p>
        </div>

        <button
          className="white-btn"
          onClick={() => go("doctors")}
        >
          Explore doctors
          <ArrowRight size={16} />
        </button>

      </section>

    </>
  );
}

function DoctorCard({ doctor, onClick }) {
  return (
    <article className="doctor-card">

      <div className="doctor-card-top">
        <div className={`avatar ${doctor.color}`}>
          {doctor.initials}
        </div>

        <span className="rating">
          <Star size={13} fill="currentColor" />
          {doctor.rating}
        </span>
      </div>

      <h3>{doctor.name}</h3>

      <p className="doctor-specialty">
        {doctor.specialty}
        <span> · </span>
        {doctor.experience}
      </p>

      <div className="doctor-meta">
        <span>
          <Hospital size={15} />
          {doctor.hospital}
        </span>

        <span>
          <MapPin size={15} />
          {doctor.location}
        </span>
      </div>

      <div className="doctor-card-bottom">

        <div>
          <small>Visiting fee</small>
          <b>৳{doctor.fee.toLocaleString("en-BD")}</b>
        </div>

        <button className="outline-btn" onClick={onClick}>
          View profile
          <ArrowRight size={14} />
        </button>

      </div>

    </article>
  );
}

function Doctors({
  query,
  setQuery,
  specialty,
  setSpecialty,
  doctors,
  chooseDoctor
}) {
  return (
    <section className="page-section container">

      <SectionTitle
        eyebrow="DOCTOR DIRECTORY"
        title="Find your specialist"
        text="Browse sample doctor profiles and explore the appointment flow."
      />

      <div className="directory-search">
        <SearchPanel
          query={query}
          setQuery={setQuery}
          specialty={specialty}
          setSpecialty={setSpecialty}
        />
      </div>

      <div className="result-count">
        {doctors.length} doctors found
        <span> · Sample demo directory</span>
      </div>

      {doctors.length ? (
        <div className="doctor-grid">
          {doctors.map(d => (
            <DoctorCard
              key={d.id}
              doctor={d}
              onClick={() => chooseDoctor(d)}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <Search size={30} />
          <h3>No doctors found</h3>
          <p>Try another name or specialty.</p>
        </div>
      )}

    </section>
  );
}

function DoctorDetail({ doctor, booking, setBooking, onBook, onBack }) {
  return (
    <section className="page-section container narrow">

      <div className="profile-card">

        <div className="profile-head">
          <div className={`avatar large ${doctor.color}`}>
            {doctor.initials}
          </div>

          <div>
            <span className="eyebrow">DOCTOR PROFILE · DEMO</span>
            <h1>{doctor.name}</h1>
            <p>
              {doctor.specialty} specialist · {doctor.experience} experience
            </p>

            <span className="rating">
              <Star size={13} fill="currentColor" />
              {doctor.rating} sample rating
            </span>
          </div>
        </div>

        <div className="profile-stats">
          <div>
            <small>Visiting fee</small>
            <b>৳{doctor.fee.toLocaleString("en-BD")}</b>
          </div>

          <div>
            <small>Next availability</small>
            <b>{doctor.next}</b>
          </div>

          <div>
            <small>Chambers</small>
            <b>{doctor.chambers.length} locations</b>
          </div>
        </div>

        <h3 className="subheading">Available chambers</h3>

        {doctor.chambers.map((c, i) => (
          <button
            key={c}
            className={
              booking.chamber === c
                ? "chamber-option selected"
                : "chamber-option"
            }
            onClick={() => setBooking(b => ({ ...b, chamber: c }))}
          >
            <span className="chamber-icon">
              <Hospital />
            </span>

            <span>
              <b>{c}</b>
              <small>
                {i === 0
                  ? doctor.location
                  : "Additional chamber · Demo location"}
              </small>
            </span>

            {booking.chamber === c && (
              <Check className="selected-check" />
            )}
          </button>
        ))}

        <div className="profile-note">
          <ShieldCheck size={17} />
          Chamber selection is demonstrated with sample information.
        </div>

        <button className="primary-btn full" onClick={onBook}>
          Continue to appointment
          <ArrowRight size={17} />
        </button>

      </div>

    </section>
  );
}

function Booking({ doctor, booking, setBooking, onSubmit, onBack }) {
  return (
    <section className="page-section container narrow">

      <div className="booking-layout">

        <form className="booking-card" onSubmit={onSubmit}>

          <span className="eyebrow">APPOINTMENT REQUEST</span>
          <h1>Book your visit</h1>
          <p className="muted">
            Complete the demo form to see the digital token flow.
          </p>

          <label>
            Patient name
            <input
              required
              value={booking.name}
              onChange={e =>
                setBooking(b => ({ ...b, name: e.target.value }))
              }
              placeholder="Enter patient name"
            />
          </label>

          <label>
            Phone number
            <input
              required
              pattern="[0-9+ -]{8,15}"
              value={booking.phone}
              onChange={e =>
                setBooking(b => ({ ...b, phone: e.target.value }))
              }
              placeholder="01XXXXXXXXX"
            />
          </label>

          <div className="form-row">

            <label>
              Appointment date
              <input
                required
                type="date"
                min="2026-11-27"
                value={booking.date}
                onChange={e =>
                  setBooking(b => ({ ...b, date: e.target.value }))
                }
              />
            </label>

            <label>
              Preferred time
              <select
                value={booking.time}
                onChange={e =>
                  setBooking(b => ({ ...b, time: e.target.value }))
                }
              >
                <option>05:30 PM</option>
                <option>06:00 PM</option>
                <option>06:30 PM</option>
                <option>07:00 PM</option>
              </select>
            </label>

          </div>

          <label>
            Patient type
            <select
              value={booking.type}
              onChange={e =>
                setBooking(b => ({ ...b, type: e.target.value }))
              }
            >
              <option>New patient</option>
              <option>Follow-up patient</option>
            </select>
          </label>

          <div className="payment-summary">

            <div>
              <span>Visiting fee</span>
              <b>৳{doctor.fee.toLocaleString("en-BD")}</b>
            </div>

            <div>
              <span>Smart Token service fee</span>
              <b>৳20</b>
            </div>

            <div className="total">
              <span>Demo total</span>
              <b>৳{(doctor.fee + 20).toLocaleString("en-BD")}</b>
            </div>

            <small>
              Illustrative pricing only. No payment will be collected.
            </small>

          </div>

          <button className="primary-btn full" type="submit">
            Generate demo token
            <ArrowRight size={17} />
          </button>

        </form>

        <aside className="booking-aside">

          <div className="mini-summary">
            <div className={`avatar ${doctor.color}`}>
              {doctor.initials}
            </div>

            <h3>{doctor.name}</h3>
            <p>{doctor.specialty}</p>

            <div className="aside-line">
              <Hospital size={16} />
              {booking.chamber}
            </div>

            <div className="aside-line">
              <CalendarDays size={16} />
              {booking.date}
            </div>

            <div className="aside-line">
              <Clock3 size={16} />
              {booking.time}
            </div>
          </div>

          <div className="secure-note">
            <ShieldCheck />
            <b>Demo booking</b>
            <p>
              This prototype simulates the booking flow. Real payment
              verification and token issuance are not connected.
            </p>
          </div>

        </aside>

      </div>

    </section>
  );
}

function Confirmation({ token, doctor, booking, go }) {
  return (
    <section className="page-section container narrow">

      <div className="confirmation-card">

        <div className="success-icon">
          <Check size={32} />
        </div>

        <span className="eyebrow">DEMO BOOKING COMPLETE</span>
        <h1>Your sample token is ready!</h1>

        <p>
          This is a simulated confirmation. No real appointment has been booked.
        </p>

        <div className="big-token">
          <small>DIGITAL TOKEN NUMBER</small>
          <strong>{token}</strong>
          <span>Sample queue position · 16</span>
        </div>

        <div className="confirmation-details">

          <div>
            <span>Doctor</span>
            <b>{doctor.name}</b>
          </div>

          <div>
            <span>Chamber</span>
            <b>{booking.chamber}</b>
          </div>

          <div>
            <span>Date & time</span>
            <b>{booking.date} · {booking.time}</b>
          </div>

          <div>
            <span>Patient type</span>
            <b>{booking.type}</b>
          </div>

        </div>

        <button
          className="primary-btn full"
          onClick={() => go("queue")}
        >
          Track sample queue
          <Activity size={17} />
        </button>

        <button
          className="text-link centered"
          onClick={() => go("home")}
        >
          Back to home
        </button>

      </div>

    </section>
  );
}

function Queue({
  token,
  tokenNumber,
  currentNumber,
  paused,
  setPaused,
  go
}) {
  const ahead = Math.max(0, tokenNumber - currentNumber);

  const estimatedWait = ahead * 8;

  const progress = Math.min(
    100,
    Math.round((currentNumber / 20) * 100)
  );

  return (
    <section className="page-section container narrow">

      <div className="queue-header">
        <span className="eyebrow">LIVE QUEUE TRACKER · DEMO</span>
        <h1>Know before your turn.</h1>
        <p>
          Follow an illustrative queue without waiting in uncertainty.
        </p>
      </div>

      <div className="queue-card">

        <div className="queue-card-top">
          <div>
            <small>YOUR TOKEN</small>
            <h2>{token}</h2>
          </div>

          <span className="live-pill">
            <i />
            LIVE DEMO
          </span>
        </div>

        <div className="queue-numbers">

          <div>
            <small>My Token</small>
            <strong>{String(tokenNumber).padStart(2, "0")}</strong>
          </div>

          <div>
            <small>Now Serving</small>
            <strong>{String(currentNumber).padStart(2, "0")}</strong>
          </div>

          <div>
            <small>Ahead of You</small>
            <strong>{ahead}</strong>
          </div>

        </div>

        <div className="queue-estimate">
          <div>
            <Clock3 size={20} />
            <span>Estimated Waiting Time</span>
          </div>

          <strong>{estimatedWait} min</strong>
        </div>

        <div className="queue-track">

          <div className="track-label">
            <span>Queue progress</span>
            <b>{progress}%</b>
          </div>

          <div className="track">
            <span style={{ width: `${progress}%` }} />
          </div>

          <div className="queue-status">
            <span className="status-dot" />

            {paused
              ? "Queue temporarily paused"
              : ahead === 0
                ? "It's your turn! Please get ready."
                : "Doctor is consulting a patient"}
          </div>

        </div>

        <div className="queue-disclaimer">
          <Clock3 size={17} />
          Estimated waiting time is illustrative and not a confirmed appointment time.
        </div>

      </div>

      <div className="queue-actions">

        <button
          className="secondary-btn"
          onClick={() => go("doctors")}
        >
          Explore doctors
        </button>

        <button
          className="primary-btn"
          onClick={() => go("dashboard")}
        >
          Open doctor demo dashboard
          <ArrowRight size={16} />
        </button>

      </div>

    </section>
  );
}

function HowItWorks({ go }) {
  const steps = [
    {
      icon: Search,
      title: "Discover care",
      desc: "Search for doctors by specialty, hospital, or location. Compare sample profiles and available chambers."
    },
    {
      icon: CalendarDays,
      title: "Choose a visit",
      desc: "Select a chamber, date, time, and consultation type through a simple appointment flow."
    },
    {
      icon: ShieldCheck,
      title: "Receive a token",
      desc: "After the proposed payment verification step, a digital token can be issued. This prototype simulates the result."
    },
    {
      icon: Activity,
      title: "Follow your queue",
      desc: "See the current queue position and an estimated waiting time that can update as the queue moves."
    }
  ];

  return (
    <section className="page-section container">

      <SectionTitle
        eyebrow="HOW SMARTCARE QUEUE WORKS"
        title="A clearer journey from booking to visit"
        text="A simple concept designed around patients, doctors, and healthcare providers."
      />

      <div className="how-grid">

        {steps.map((s, i) => (
          <div className="how-card" key={s.title}>
            <span className="how-number">0{i + 1}</span>
            <s.icon />
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </div>
        ))}

      </div>

      <div className="architecture-card">

        <span className="eyebrow">PROPOSED SYSTEM FLOW</span>
        <h2>One connected experience</h2>

        <div className="architecture-flow">
          <span>Patient UI</span>
          <ArrowRight />
          <span>Booking & Token</span>
          <ArrowRight />
          <span>Queue Engine</span>
          <ArrowRight />
          <span>Live Updates</span>
        </div>

        <p>
          Conceptual architecture only. Backend services and integrations
          are not part of this frontend prototype.
        </p>

      </div>

      <button
        className="primary-btn"
        onClick={() => go("doctors")}
      >
        Try the demo
        <ArrowRight size={16} />
      </button>

    </section>
  );
}

function DoctorDashboard({
  paused,
  setPaused,
  currentNumber,
  setCurrentNumber
}) {
  return (
    <section className="page-section container">

      <div className="dashboard-heading">

        <div>
          <span className="eyebrow">DOCTOR WORKSPACE · DEMO</span>
          <h1>Queue management</h1>
          <p>Illustrative dashboard for a chamber operator.</p>
        </div>

        <span className="demo-chip">DEMO CONTROLS</span>

      </div>

      <div className="dashboard-grid">

        <div className="dash-main">

          <div className="dash-stats">

            <div>
              <small>Now serving</small>
              <strong>{String(currentNumber).padStart(2, "0")}</strong>
            </div>

            <div>
              <small>Waiting patients</small>
              <strong>{Math.max(0, 20 - currentNumber)}</strong>
            </div>

            <div>
              <small>Completed</small>
              <strong>{currentNumber - 1}</strong>
            </div>

          </div>

          <div className="current-patient">

            <div>
              <span className="eyebrow">CURRENT PATIENT</span>
              <h2>Patient {String(currentNumber).padStart(2, "0")}</h2>
              <p>New consultation · Sample record</p>
            </div>

            <span className="patient-avatar">
              <UserRound />
            </span>

          </div>

          <div className="dashboard-controls">

            <button
              className="secondary-btn"
              onClick={() => setPaused(v => !v)}
            >
              {paused ? <Play size={16} /> : <Pause size={16} />}
              {paused ? "Resume queue" : "Pause queue"}
            </button>

            <button
              className="primary-btn"
              onClick={() => setCurrentNumber(n => Math.min(20, n + 1))}
              disabled={paused || currentNumber >= 20}
            >
              Next patient
              <SkipForward size={16} />
            </button>

          </div>

          <p className="control-hint">
            These buttons change only the local demonstration state;
            no real patient queue is affected.
          </p>

        </div>

        <aside className="up-next">

          <h3>Up next</h3>

          {[1, 2, 3].map(n => (
            <div className="up-next-row" key={n}>

              <span>
                {String(currentNumber + n).padStart(2, "0")}
              </span>

              <div>
                <b>Patient {currentNumber + n}</b>
                <small>
                  {n === 1 ? "Follow-up" : "New consultation"}
                </small>
              </div>

              <span className="wait-tag">
                {n * 8} min
              </span>

            </div>
          ))}

        </aside>

      </div>

    </section>
  );
}

export default App;
