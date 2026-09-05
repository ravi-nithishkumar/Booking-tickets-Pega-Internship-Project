import React, { useState, useMemo, useCallback } from "react";

/* ---------------------------------------------------------
   CineWave Entertainment — Ticket Booking & Management
   Design tokens
   bg #0B0F1A · surface #141B2E · surface-2 #1C2540
   accent primary (marquee) #FF3D68 · accent secondary (screen) #00D9C0
   accent gold (premium) #F5B942 · text #F2F0EA · muted #8A93A8
   display: Bebas Neue · body: Work Sans · mono: JetBrains Mono
--------------------------------------------------------- */

const FONT_LINK_ID = "cinewave-fonts";
function useFonts() {
  React.useEffect(() => {
    if (document.getElementById(FONT_LINK_ID)) return;
    const link = document.createElement("link");
    link.id = FONT_LINK_ID;
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Work+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap";
    document.head.appendChild(link);
  }, []);
}

const GENRES = ["Sci-Fi", "Drama", "Action", "Animation", "Thriller", "Comedy"];
const ROWS = ["A", "B", "C", "D", "E", "F", "G", "H"];
const COLS = 12;
const PREMIUM_ROWS = ["D", "E"]; // center rows, best view
const SCREENS = ["Screen 1", "Screen 2", "Screen 3 (IMAX)"];

const uid = (p) => `${p}-${Math.random().toString(36).slice(2, 8)}-${Date.now().toString(36).slice(-4)}`;

const initialMovies = [
  { id: "m1", title: "Nebula Drift", genre: "Sci-Fi", duration: 128, rating: "PG-13", hue: 260 },
  { id: "m2", title: "Salt & Ember", genre: "Drama", duration: 111, rating: "R", hue: 12 },
  { id: "m3", title: "Iron Verdict", genre: "Action", duration: 134, rating: "PG-13", hue: 340 },
  { id: "m4", title: "Paper Moons", genre: "Animation", duration: 96, rating: "PG", hue: 175 },
];

function seedShowtimes() {
  const today = new Date();
  const dstr = (offset) => {
    const d = new Date(today);
    d.setDate(d.getDate() + offset);
    return d.toISOString().slice(0, 10);
  };
  return [
    { id: uid("st"), movieId: "m1", date: dstr(0), time: "18:30", screen: SCREENS[0], basePrice: 12, premiumPrice: 18, active: true, booked: {} },
    { id: uid("st"), movieId: "m1", date: dstr(0), time: "21:15", screen: SCREENS[2], basePrice: 15, premiumPrice: 22, active: true, booked: {} },
    { id: uid("st"), movieId: "m2", date: dstr(0), time: "19:00", screen: SCREENS[1], basePrice: 11, premiumPrice: 16, active: true, booked: {} },
    { id: uid("st"), movieId: "m3", date: dstr(1), time: "20:00", screen: SCREENS[0], basePrice: 13, premiumPrice: 19, active: true, booked: {} },
    { id: uid("st"), movieId: "m4", date: dstr(1), time: "16:45", screen: SCREENS[1], basePrice: 10, premiumPrice: 14, active: false, booked: {} },
  ];
}

function seatId(row, col) {
  return `${row}${col}`;
}
function isPremium(row) {
  return PREMIUM_ROWS.includes(row);
}
function fmtMoney(n) {
  return `$${n.toFixed(2)}`;
}
function fmtDate(dstr) {
  const d = new Date(dstr + "T00:00:00");
  return d.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
}

/* ---------------- Notifications ---------------- */
function useNotifications() {
  const [items, setItems] = useState([]);
  const push = useCallback((title, body) => {
    setItems((prev) => [{ id: uid("n"), title, body, ts: Date.now(), read: false }, ...prev].slice(0, 40));
  }, []);
  const markAllRead = useCallback(() => {
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);
  const unread = items.filter((n) => !n.read).length;
  return { items, push, markAllRead, unread };
}

/* ---------------- Header ---------------- */
function Header({ role, setRole, notif }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="cw-header">
      <div className="cw-brand">
        <span className="cw-brand-mark">CW</span>
        <span className="cw-brand-name">CineWave <em>Entertainment</em></span>
      </div>
      <div className="cw-header-right">
        <div className="cw-role-toggle" role="tablist" aria-label="Choose role">
          <button
            role="tab"
            aria-selected={role === "customer"}
            className={role === "customer" ? "active" : ""}
            onClick={() => setRole("customer")}
          >
            Customer
          </button>
          <button
            role="tab"
            aria-selected={role === "staff"}
            className={role === "staff" ? "active" : ""}
            onClick={() => setRole("staff")}
          >
            Staff
          </button>
        </div>
        <div className="cw-bell-wrap">
          <button
            className="cw-bell"
            aria-label="Notifications"
            onClick={() => {
              setOpen((o) => !o);
              if (!open) notif.markAllRead();
            }}
          >
            <BellIcon />
            {notif.unread > 0 && <span className="cw-badge">{notif.unread}</span>}
          </button>
          {open && (
            <div className="cw-notif-panel">
              <div className="cw-notif-panel-title">Notifications</div>
              {notif.items.length === 0 && <div className="cw-notif-empty">Nothing yet.</div>}
              {notif.items.map((n) => (
                <div className="cw-notif-item" key={n.id}>
                  <div className="cw-notif-item-title">{n.title}</div>
                  <div className="cw-notif-item-body">{n.body}</div>
                  <div className="cw-notif-item-ts">{new Date(n.ts).toLocaleTimeString()}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

function BellIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 3a5 5 0 0 0-5 5v3.2c0 .5-.16 1-.46 1.4L5 15h14l-1.54-2.4a2.4 2.4 0 0 1-.46-1.4V8a5 5 0 0 0-5-5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M9.5 18a2.5 2.5 0 0 0 5 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

/* ---------------- Movie poster card ---------------- */
function PosterCard({ movie, onSelect, subtitle }) {
  return (
    <button className="cw-poster" style={{ "--hue": movie.hue }} onClick={() => onSelect(movie)}>
      <div className="cw-poster-art">
        <span className="cw-poster-glyph">{movie.title.slice(0, 1)}</span>
      </div>
      <div className="cw-poster-info">
        <div className="cw-poster-title">{movie.title}</div>
        <div className="cw-poster-meta">
          {movie.genre} · {movie.duration}m · {movie.rating}
        </div>
        {subtitle && <div className="cw-poster-sub">{subtitle}</div>}
      </div>
    </button>
  );
}

/* ---------------- Customer: Movie Grid ---------------- */
function MovieGrid({ movies, showtimes, onPick }) {
  return (
    <section>
      <h2 className="cw-section-title">Now showing</h2>
      <div className="cw-grid">
        {movies.map((m) => {
          const count = showtimes.filter((s) => s.movieId === m.id && s.active).length;
          return (
            <PosterCard
              key={m.id}
              movie={m}
              subtitle={count > 0 ? `${count} showtime${count > 1 ? "s" : ""} available` : "No showtimes scheduled"}
              onSelect={() => count > 0 && onPick(m)}
            />
          );
        })}
      </div>
    </section>
  );
}

/* ---------------- Customer: Showtime list ---------------- */
function ShowtimeList({ movie, showtimes, onBack, onPick }) {
  const list = showtimes.filter((s) => s.movieId === movie.id && s.active);
  return (
    <section>
      <button className="cw-back" onClick={onBack}>&larr; All movies</button>
      <h2 className="cw-section-title">{movie.title}</h2>
      <p className="cw-muted">{movie.genre} · {movie.duration} min · {movie.rating}</p>
      <div className="cw-showtime-list">
        {list.length === 0 && <p className="cw-muted">No showtimes currently scheduled for this title.</p>}
        {list.map((s) => {
          const bookedCount = Object.keys(s.booked).length;
          const total = ROWS.length * COLS;
          const left = total - bookedCount;
          return (
            <button className="cw-showtime-card" key={s.id} onClick={() => onPick(s)}>
              <div className="cw-showtime-time">{s.time}</div>
              <div className="cw-showtime-meta">
                <div>{fmtDate(s.date)} · {s.screen}</div>
                <div className="cw-muted small">
                  From {fmtMoney(s.basePrice)} · {left} seat{left !== 1 ? "s" : ""} left
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

/* ---------------- Customer: Seat map ---------------- */
function SeatMap({ movie, showtime, onBack, onConfirm }) {
  const [selected, setSelected] = useState([]);

  const toggleSeat = (id, booked) => {
    if (booked) return;
    setSelected((prev) => (prev.includes(id) ? prev.filter((s) => s !== id) : prev.length >= 8 ? prev : [...prev, id]));
  };

  const total = selected.reduce((sum, id) => {
    const row = id[0];
    return sum + (isPremium(row) ? showtime.premiumPrice : showtime.basePrice);
  }, 0);

  return (
    <section>
      <button className="cw-back" onClick={onBack}>&larr; Showtimes</button>
      <h2 className="cw-section-title">{movie.title}</h2>
      <p className="cw-muted">{fmtDate(showtime.date)} · {showtime.time} · {showtime.screen}</p>

      <div className="cw-screen-wrap">
        <svg viewBox="0 0 400 60" className="cw-screen-svg" aria-hidden="true">
          <path d="M10 50 Q200 5 390 50" stroke="url(#screenGrad)" strokeWidth="4" fill="none" strokeLinecap="round" />
          <defs>
            <linearGradient id="screenGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#00D9C0" stopOpacity="0.15" />
              <stop offset="0.5" stopColor="#00D9C0" stopOpacity="0.9" />
              <stop offset="1" stopColor="#00D9C0" stopOpacity="0.15" />
            </linearGradient>
          </defs>
        </svg>
        <div className="cw-screen-label">SCREEN</div>
      </div>

      <div className="cw-seatmap">
        {ROWS.map((row) => (
          <div className="cw-seat-row" key={row}>
            <span className="cw-row-label">{row}</span>
            <div className="cw-seat-cells">
              {Array.from({ length: COLS }, (_, i) => i + 1).map((col) => {
                const id = seatId(row, col);
                const booked = !!showtime.booked[id];
                const chosen = selected.includes(id);
                const premium = isPremium(row);
                return (
                  <button
                    key={id}
                    className={`cw-seat ${booked ? "booked" : ""} ${chosen ? "chosen" : ""} ${premium ? "premium" : ""}`}
                    onClick={() => toggleSeat(id, booked)}
                    disabled={booked}
                    aria-label={`Seat ${id}${booked ? " unavailable" : premium ? " premium" : " standard"}`}
                    title={`${id}${premium ? " · Premium" : ""}`}
                  >
                    {col}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="cw-legend">
        <span><i className="dot avail" />Available</span>
        <span><i className="dot premium" />Premium</span>
        <span><i className="dot chosen" />Selected</span>
        <span><i className="dot booked" />Booked</span>
      </div>

      <div className="cw-seat-summary">
        <div>
          <div className="cw-summary-label">Selected seats</div>
          <div className="cw-summary-value">{selected.length ? selected.sort().join(", ") : "None yet"}</div>
        </div>
        <div className="cw-summary-price">
          <div className="cw-summary-label">Total</div>
          <div className="cw-summary-total">{fmtMoney(total)}</div>
        </div>
        <button className="cw-cta" disabled={selected.length === 0} onClick={() => onConfirm(selected, total)}>
          Continue ({selected.length})
        </button>
      </div>
    </section>
  );
}

/* ---------------- Customer: details + confirm ---------------- */
function BookingForm({ movie, showtime, seats, total, onBack, onConfirmed }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const canSubmit = name.trim().length > 1 && /\S+@\S+\.\S+/.test(email);

  return (
    <section>
      <button className="cw-back" onClick={onBack}>&larr; Seats</button>
      <h2 className="cw-section-title">Confirm your booking</h2>
      <div className="cw-summary-box">
        <div className="cw-summary-box-row"><span>Film</span><strong>{movie.title}</strong></div>
        <div className="cw-summary-box-row"><span>Showtime</span><strong>{fmtDate(showtime.date)} · {showtime.time} · {showtime.screen}</strong></div>
        <div className="cw-summary-box-row"><span>Seats</span><strong>{seats.sort().join(", ")}</strong></div>
        <div className="cw-summary-box-row total"><span>Total</span><strong>{fmtMoney(total)}</strong></div>
      </div>

      <form
        className="cw-form"
        onSubmit={(e) => {
          e.preventDefault();
          if (canSubmit) onConfirmed({ name: name.trim(), email: email.trim() });
        }}
      >
        <label>
          Full name
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Jordan Lee" required />
        </label>
        <label>
          Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="jordan@email.com" required />
        </label>
        <button className="cw-cta" type="submit" disabled={!canSubmit}>
          Confirm booking · {fmtMoney(total)}
        </button>
      </form>
    </section>
  );
}

/* ---------------- Customer: ticket stub ---------------- */
function TicketStub({ booking, movie, showtime, onDone }) {
  return (
    <section>
      <h2 className="cw-section-title">You're all set 🎬</h2>
      <p className="cw-muted">A confirmation was sent to {booking.email}.</p>
      <div className="cw-ticket">
        <div className="cw-ticket-main">
          <div className="cw-ticket-film">{movie.title}</div>
          <div className="cw-ticket-row"><span>Date</span><strong>{fmtDate(showtime.date)}</strong></div>
          <div className="cw-ticket-row"><span>Time</span><strong>{showtime.time}</strong></div>
          <div className="cw-ticket-row"><span>Screen</span><strong>{showtime.screen}</strong></div>
          <div className="cw-ticket-row"><span>Seats</span><strong>{booking.seats.sort().join(", ")}</strong></div>
          <div className="cw-ticket-row"><span>Guest</span><strong>{booking.name}</strong></div>
        </div>
        <div className="cw-ticket-stub">
          <div className="cw-ticket-stub-code">{booking.id.toUpperCase()}</div>
          <div className="cw-ticket-stub-total">{fmtMoney(booking.total)}</div>
        </div>
      </div>
      <button className="cw-cta ghost" onClick={onDone}>Book another movie</button>
    </section>
  );
}

/* ---------------- Customer: my bookings ---------------- */
function MyBookings({ bookings, movies, onCancel }) {
  const [email, setEmail] = useState("");
  const mine = bookings.filter((b) => b.email.toLowerCase() === email.trim().toLowerCase() && email.trim() !== "" && b.status === "confirmed");
  return (
    <section>
      <h2 className="cw-section-title">My bookings</h2>
      <label className="cw-lookup">
        Look up by email
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="jordan@email.com" />
      </label>
      {email.trim() !== "" && mine.length === 0 && <p className="cw-muted">No confirmed bookings found for this email.</p>}
      <div className="cw-booking-list">
        {mine.map((b) => {
          const movie = movies.find((m) => m.id === b.movieId);
          return (
            <div className="cw-booking-row" key={b.id}>
              <div>
                <div className="cw-booking-row-title">{movie?.title}</div>
                <div className="cw-muted small">{fmtDate(b.date)} · {b.time} · Seats {b.seats.sort().join(", ")}</div>
              </div>
              <div className="cw-booking-row-right">
                <span className="cw-price-tag">{fmtMoney(b.total)}</span>
                <button className="cw-link-btn danger" onClick={() => onCancel(b)}>Cancel</button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ---------------- Staff dashboard ---------------- */
function StaffApp({ movies, setMovies, showtimes, setShowtimes, bookings, notif }) {
  const [tab, setTab] = useState("overview");

  const revenue = bookings.filter((b) => b.status === "confirmed").reduce((s, b) => s + b.total, 0);
  const seatsSold = bookings.filter((b) => b.status === "confirmed").reduce((s, b) => s + b.seats.length, 0);

  return (
    <section>
      <div className="cw-staff-tabs">
        {[
          ["overview", "Overview"],
          ["movies", "Movies"],
          ["showtimes", "Showtimes & pricing"],
          ["bookings", "Bookings"],
        ].map(([key, label]) => (
          <button key={key} className={tab === key ? "active" : ""} onClick={() => setTab(key)}>
            {label}
          </button>
        ))}
      </div>

      {tab === "overview" && (
        <div className="cw-stat-grid">
          <div className="cw-stat-card">
            <div className="cw-stat-label">Confirmed bookings</div>
            <div className="cw-stat-value">{bookings.filter((b) => b.status === "confirmed").length}</div>
          </div>
          <div className="cw-stat-card">
            <div className="cw-stat-label">Seats sold</div>
            <div className="cw-stat-value">{seatsSold}</div>
          </div>
          <div className="cw-stat-card">
            <div className="cw-stat-label">Revenue</div>
            <div className="cw-stat-value">{fmtMoney(revenue)}</div>
          </div>
          <div className="cw-stat-card">
            <div className="cw-stat-label">Active showtimes</div>
            <div className="cw-stat-value">{showtimes.filter((s) => s.active).length}</div>
          </div>
        </div>
      )}

      {tab === "movies" && <StaffMovies movies={movies} setMovies={setMovies} notif={notif} />}
      {tab === "showtimes" && (
        <StaffShowtimes movies={movies} showtimes={showtimes} setShowtimes={setShowtimes} notif={notif} />
      )}
      {tab === "bookings" && <StaffBookings bookings={bookings} movies={movies} />}
    </section>
  );
}

function StaffMovies({ movies, setMovies, notif }) {
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState(GENRES[0]);
  const [duration, setDuration] = useState(110);
  const [rating, setRating] = useState("PG-13");

  const addMovie = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    const m = { id: uid("m"), title: title.trim(), genre, duration: Number(duration), rating, hue: Math.floor(Math.random() * 360) };
    setMovies((prev) => [...prev, m]);
    notif.push("Movie added", `${m.title} is now in the catalog.`);
    setTitle("");
    setDuration(110);
  };

  return (
    <div>
      <h3 className="cw-subtitle">Catalog</h3>
      <div className="cw-grid staff">
        {movies.map((m) => (
          <PosterCard key={m.id} movie={m} onSelect={() => {}} />
        ))}
      </div>

      <h3 className="cw-subtitle">Add a movie</h3>
      <form className="cw-form row" onSubmit={addMovie}>
        <label>
          Title
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="The Last Reel" required />
        </label>
        <label>
          Genre
          <select value={genre} onChange={(e) => setGenre(e.target.value)}>
            {GENRES.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </label>
        <label>
          Duration (min)
          <input type="number" min="40" max="240" value={duration} onChange={(e) => setDuration(e.target.value)} />
        </label>
        <label>
          Rating
          <select value={rating} onChange={(e) => setRating(e.target.value)}>
            {["G", "PG", "PG-13", "R"].map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </label>
        <button className="cw-cta compact" type="submit">Add to catalog</button>
      </form>
    </div>
  );
}

function StaffShowtimes({ movies, showtimes, setShowtimes, notif }) {
  const [movieId, setMovieId] = useState(movies[0]?.id ?? "");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [time, setTime] = useState("19:00");
  const [screen, setScreen] = useState(SCREENS[0]);
  const [basePrice, setBasePrice] = useState(12);
  const [premiumPrice, setPremiumPrice] = useState(18);

  const addShowtime = (e) => {
    e.preventDefault();
    if (!movieId) return;
    const s = {
      id: uid("st"),
      movieId,
      date,
      time,
      screen,
      basePrice: Number(basePrice),
      premiumPrice: Number(premiumPrice),
      active: true,
      booked: {},
    };
    setShowtimes((prev) => [...prev, s]);
    const movie = movies.find((m) => m.id === movieId);
    notif.push("Showtime scheduled", `${movie?.title} · ${fmtDate(date)} ${time} on ${screen}.`);
  };

  const toggleActive = (id) => {
    setShowtimes((prev) => prev.map((s) => (s.id === id ? { ...s, active: !s.active } : s)));
  };

  const updatePrice = (id, field, value) => {
    setShowtimes((prev) => prev.map((s) => (s.id === id ? { ...s, [field]: Number(value) || 0 } : s)));
  };

  return (
    <div>
      <h3 className="cw-subtitle">Scheduled showtimes</h3>
      <div className="cw-table">
        <div className="cw-table-head">
          <span>Film</span><span>Date & time</span><span>Screen</span><span>Standard</span><span>Premium</span><span>Booked</span><span>Available</span>
        </div>
        {showtimes.map((s) => {
          const movie = movies.find((m) => m.id === s.movieId);
          const bookedCount = Object.keys(s.booked).length;
          return (
            <div className="cw-table-row" key={s.id}>
              <span>{movie?.title ?? "—"}</span>
              <span>{fmtDate(s.date)} · {s.time}</span>
              <span>{s.screen}</span>
              <span>
                <input
                  className="cw-mini-input"
                  type="number"
                  value={s.basePrice}
                  onChange={(e) => updatePrice(s.id, "basePrice", e.target.value)}
                />
              </span>
              <span>
                <input
                  className="cw-mini-input"
                  type="number"
                  value={s.premiumPrice}
                  onChange={(e) => updatePrice(s.id, "premiumPrice", e.target.value)}
                />
              </span>
              <span>{bookedCount} / {ROWS.length * COLS}</span>
              <span>
                <button className={`cw-toggle ${s.active ? "on" : ""}`} onClick={() => toggleActive(s.id)}>
                  {s.active ? "Available" : "Paused"}
                </button>
              </span>
            </div>
          );
        })}
      </div>

      <h3 className="cw-subtitle">Schedule a showtime</h3>
      <form className="cw-form row" onSubmit={addShowtime}>
        <label>
          Film
          <select value={movieId} onChange={(e) => setMovieId(e.target.value)}>
            {movies.map((m) => (
              <option key={m.id} value={m.id}>{m.title}</option>
            ))}
          </select>
        </label>
        <label>
          Date
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
        <label>
          Time
          <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
        </label>
        <label>
          Screen
          <select value={screen} onChange={(e) => setScreen(e.target.value)}>
            {SCREENS.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label>
          Standard price
          <input type="number" min="1" value={basePrice} onChange={(e) => setBasePrice(e.target.value)} />
        </label>
        <label>
          Premium price
          <input type="number" min="1" value={premiumPrice} onChange={(e) => setPremiumPrice(e.target.value)} />
        </label>
        <button className="cw-cta compact" type="submit">Schedule</button>
      </form>
    </div>
  );
}

function StaffBookings({ bookings, movies }) {
  return (
    <div>
      <h3 className="cw-subtitle">All bookings</h3>
      <div className="cw-table">
        <div className="cw-table-head">
          <span>Film</span><span>Guest</span><span>Date & time</span><span>Seats</span><span>Total</span><span>Status</span>
        </div>
        {bookings.length === 0 && <p className="cw-muted" style={{ padding: "12px 0" }}>No bookings yet.</p>}
        {bookings
          .slice()
          .sort((a, b) => b.ts - a.ts)
          .map((b) => {
            const movie = movies.find((m) => m.id === b.movieId);
            return (
              <div className="cw-table-row" key={b.id}>
                <span>{movie?.title ?? "—"}</span>
                <span>{b.name}<br /><span className="cw-muted small">{b.email}</span></span>
                <span>{fmtDate(b.date)} · {b.time}</span>
                <span>{b.seats.sort().join(", ")}</span>
                <span>{fmtMoney(b.total)}</span>
                <span className={`cw-status ${b.status}`}>{b.status}</span>
              </div>
            );
          })}
      </div>
    </div>
  );
}

/* ---------------- App root ---------------- */
export default function App() {
  useFonts();
  const [role, setRole] = useState("customer");
  const [movies, setMovies] = useState(initialMovies);
  const [showtimes, setShowtimes] = useState(seedShowtimes);
  const [bookings, setBookings] = useState([]);
  const notif = useNotifications();

  // customer flow state
  const [step, setStep] = useState("grid"); // grid | showtimes | seats | form | ticket | mybookings
  const [activeMovie, setActiveMovie] = useState(null);
  const [activeShowtime, setActiveShowtime] = useState(null);
  const [draftSeats, setDraftSeats] = useState([]);
  const [draftTotal, setDraftTotal] = useState(0);
  const [lastBooking, setLastBooking] = useState(null);

  const findShowtime = (id) => showtimes.find((s) => s.id === id);

  const handleConfirmSeats = (seats, total) => {
    setDraftSeats(seats);
    setDraftTotal(total);
    setStep("form");
  };

  const handleConfirmed = ({ name, email }) => {
    const st = activeShowtime;
    const booking = {
      id: uid("cw"),
      movieId: activeMovie.id,
      showtimeId: st.id,
      date: st.date,
      time: st.time,
      screen: st.screen,
      seats: draftSeats,
      total: draftTotal,
      name,
      email,
      status: "confirmed",
      ts: Date.now(),
    };
    setBookings((prev) => [...prev, booking]);
    setShowtimes((prev) =>
      prev.map((s) => {
        if (s.id !== st.id) return s;
        const booked = { ...s.booked };
        draftSeats.forEach((seat) => (booked[seat] = booking.id));
        return { ...s, booked };
      })
    );
    setActiveShowtime((prev) => {
      const booked = { ...prev.booked };
      draftSeats.forEach((seat) => (booked[seat] = booking.id));
      return { ...prev, booked };
    });
    setLastBooking(booking);
    notif.push("Booking confirmed", `${activeMovie.title} · ${draftSeats.length} seat(s) · e-ticket sent to ${email}.`);
    setStep("ticket");
  };

  const handleCancel = (booking) => {
    setBookings((prev) => prev.map((b) => (b.id === booking.id ? { ...b, status: "cancelled" } : b)));
    setShowtimes((prev) =>
      prev.map((s) => {
        if (s.id !== booking.showtimeId) return s;
        const booked = { ...s.booked };
        booking.seats.forEach((seat) => delete booked[seat]);
        return { ...s, booked };
      })
    );
    notif.push("Booking cancelled", `Seats for ${booking.seats.join(", ")} were released back to availability.`);
  };

  const resetCustomerFlow = () => {
    setStep("grid");
    setActiveMovie(null);
    setActiveShowtime(null);
    setDraftSeats([]);
    setDraftTotal(0);
    setLastBooking(null);
  };

  React.useEffect(() => {
    resetCustomerFlow();
  }, [role]);

  return (
    <div className="cw-root">
      <style>{CSS}</style>
      <Header role={role} setRole={setRole} notif={notif} />
      <main className="cw-main">
        {role === "customer" ? (
          <>
            <nav className="cw-subnav">
              <button className={step !== "mybookings" ? "active" : ""} onClick={resetCustomerFlow}>Book tickets</button>
              <button className={step === "mybookings" ? "active" : ""} onClick={() => setStep("mybookings")}>My bookings</button>
            </nav>

            {step === "grid" && <MovieGrid movies={movies} showtimes={showtimes} onPick={(m) => { setActiveMovie(m); setStep("showtimes"); }} />}

            {step === "showtimes" && activeMovie && (
              <ShowtimeList
                movie={activeMovie}
                showtimes={showtimes}
                onBack={() => setStep("grid")}
                onPick={(s) => { setActiveShowtime(s); setStep("seats"); }}
              />
            )}

            {step === "seats" && activeMovie && activeShowtime && (
              <SeatMap
                movie={activeMovie}
                showtime={findShowtime(activeShowtime.id) || activeShowtime}
                onBack={() => setStep("showtimes")}
                onConfirm={handleConfirmSeats}
              />
            )}

            {step === "form" && activeMovie && activeShowtime && (
              <BookingForm
                movie={activeMovie}
                showtime={activeShowtime}
                seats={draftSeats}
                total={draftTotal}
                onBack={() => setStep("seats")}
                onConfirmed={handleConfirmed}
              />
            )}

            {step === "ticket" && lastBooking && (
              <TicketStub booking={lastBooking} movie={activeMovie} showtime={activeShowtime} onDone={resetCustomerFlow} />
            )}

            {step === "mybookings" && <MyBookings bookings={bookings} movies={movies} onCancel={handleCancel} />}
          </>
        ) : (
          <StaffApp
            movies={movies}
            setMovies={setMovies}
            showtimes={showtimes}
            setShowtimes={setShowtimes}
            bookings={bookings}
            notif={notif}
          />
        )}
      </main>
    </div>
  );
}

/* ---------------- Styles ---------------- */
const CSS = `
:root{
  --bg:#0B0F1A; --surface:#141B2E; --surface-2:#1C2540;
  --accent:#FF3D68; --accent-2:#00D9C0; --gold:#F5B942;
  --text:#F2F0EA; --muted:#8A93A8; --border:#2A3352;
  --display: 'Bebas Neue', sans-serif;
  --body: 'Work Sans', sans-serif;
  --mono: 'JetBrains Mono', monospace;
}
.cw-root{ background:var(--bg); color:var(--text); font-family:var(--body); min-height:100%; border-radius:12px; overflow:hidden; }
.cw-root *{ box-sizing:border-box; }
.cw-header{ display:flex; align-items:center; justify-content:space-between; padding:16px 24px; border-bottom:1px solid var(--border);
  background:linear-gradient(180deg, var(--surface), var(--bg)); position:relative; }
.cw-brand{ display:flex; align-items:center; gap:10px; }
.cw-brand-mark{ font-family:var(--display); font-size:22px; letter-spacing:1px; background:var(--accent); color:#0B0F1A;
  width:36px; height:36px; border-radius:8px; display:flex; align-items:center; justify-content:center; box-shadow:0 0 18px rgba(255,61,104,.45); }
.cw-brand-name{ font-family:var(--display); font-size:22px; letter-spacing:1px; }
.cw-brand-name em{ color:var(--accent-2); font-style:normal; }
.cw-header-right{ display:flex; align-items:center; gap:14px; }
.cw-role-toggle{ display:flex; background:var(--surface-2); border:1px solid var(--border); border-radius:999px; padding:3px; }
.cw-role-toggle button{ background:none; border:none; color:var(--muted); font-family:var(--body); font-weight:600; font-size:13px;
  padding:7px 16px; border-radius:999px; cursor:pointer; transition:.15s; }
.cw-role-toggle button.active{ background:var(--accent); color:#0B0F1A; }
.cw-bell-wrap{ position:relative; }
.cw-bell{ background:var(--surface-2); border:1px solid var(--border); color:var(--text); width:38px; height:38px; border-radius:10px;
  display:flex; align-items:center; justify-content:center; cursor:pointer; position:relative; }
.cw-badge{ position:absolute; top:-6px; right:-6px; background:var(--accent); color:#0B0F1A; font-size:10px; font-weight:700;
  min-width:16px; height:16px; border-radius:8px; display:flex; align-items:center; justify-content:center; padding:0 4px; }
.cw-notif-panel{ position:absolute; right:0; top:46px; width:300px; max-height:360px; overflow:auto; background:var(--surface-2);
  border:1px solid var(--border); border-radius:12px; padding:10px; z-index:20; box-shadow:0 12px 30px rgba(0,0,0,.5); }
.cw-notif-panel-title{ font-family:var(--display); letter-spacing:.5px; font-size:15px; padding:4px 6px 8px; }
.cw-notif-empty{ color:var(--muted); font-size:13px; padding:6px; }
.cw-notif-item{ padding:8px 6px; border-top:1px solid var(--border); }
.cw-notif-item-title{ font-weight:600; font-size:13px; }
.cw-notif-item-body{ color:var(--muted); font-size:12px; margin-top:2px; }
.cw-notif-item-ts{ color:var(--muted); font-size:10px; margin-top:4px; font-family:var(--mono); }

.cw-main{ padding:24px; max-width:980px; margin:0 auto; }
.cw-subnav{ display:flex; gap:8px; margin-bottom:20px; }
.cw-subnav button{ background:var(--surface); border:1px solid var(--border); color:var(--muted); padding:8px 16px; border-radius:999px;
  font-weight:600; font-size:13px; cursor:pointer; }
.cw-subnav button.active{ color:var(--text); border-color:var(--accent-2); box-shadow:inset 0 0 0 1px var(--accent-2); }

.cw-section-title{ font-family:var(--display); font-size:32px; letter-spacing:.5px; margin:0 0 4px; }
.cw-subtitle{ font-family:var(--display); font-size:20px; letter-spacing:.5px; margin:28px 0 12px; color:var(--accent-2); }
.cw-muted{ color:var(--muted); margin:0 0 16px; }
.cw-muted.small{ font-size:12px; margin:0; }
.cw-back{ background:none; border:none; color:var(--accent-2); cursor:pointer; font-weight:600; font-size:13px; padding:0 0 14px; }

.cw-grid{ display:grid; grid-template-columns:repeat(auto-fill, minmax(160px,1fr)); gap:16px; }
.cw-grid.staff{ margin-bottom:8px; }
.cw-poster{ background:var(--surface); border:1px solid var(--border); border-radius:14px; padding:0; overflow:hidden; text-align:left;
  cursor:pointer; color:var(--text); display:flex; flex-direction:column; transition:transform .15s, border-color .15s; }
.cw-poster:hover{ transform:translateY(-3px); border-color:var(--accent-2); }
.cw-poster-art{ height:110px; display:flex; align-items:center; justify-content:center;
  background:linear-gradient(135deg, hsl(var(--hue) 70% 22%), hsl(calc(var(--hue) + 40) 70% 12%)); }
.cw-poster-glyph{ font-family:var(--display); font-size:44px; color:rgba(242,240,234,.85); }
.cw-poster-info{ padding:12px; }
.cw-poster-title{ font-weight:700; font-size:14px; margin-bottom:2px; }
.cw-poster-meta{ color:var(--muted); font-size:11px; }
.cw-poster-sub{ color:var(--accent-2); font-size:11px; margin-top:6px; font-weight:600; }

.cw-showtime-list{ display:flex; flex-direction:column; gap:10px; }
.cw-showtime-card{ display:flex; align-items:center; gap:18px; background:var(--surface); border:1px solid var(--border);
  border-radius:12px; padding:14px 18px; cursor:pointer; color:var(--text); text-align:left; }
.cw-showtime-card:hover{ border-color:var(--accent); }
.cw-showtime-time{ font-family:var(--mono); font-size:20px; color:var(--accent-2); min-width:70px; }

.cw-screen-wrap{ text-align:center; margin:18px 0 8px; }
.cw-screen-svg{ width:100%; max-width:420px; height:36px; }
.cw-screen-label{ font-family:var(--mono); font-size:10px; letter-spacing:4px; color:var(--accent-2); opacity:.8; }

.cw-seatmap{ display:flex; flex-direction:column; gap:6px; align-items:center; margin:12px 0 18px; overflow-x:auto; padding-bottom:4px; }
.cw-seat-row{ display:flex; align-items:center; gap:8px; }
.cw-row-label{ width:16px; color:var(--muted); font-family:var(--mono); font-size:11px; text-align:center; }
.cw-seat-cells{ display:flex; gap:5px; }
.cw-seat{ width:24px; height:24px; border-radius:5px 5px 8px 8px; border:1px solid var(--border); background:var(--surface-2);
  color:var(--muted); font-size:9px; font-family:var(--mono); cursor:pointer; display:flex; align-items:center; justify-content:center; }
.cw-seat.premium{ border-color:rgba(245,185,66,.5); box-shadow:inset 0 0 0 1px rgba(245,185,66,.15); }
.cw-seat.chosen{ background:var(--accent); border-color:var(--accent); color:#0B0F1A; font-weight:700; }
.cw-seat.booked{ background:#232A42; color:#454f6d; cursor:not-allowed; border-color:#232A42; }
.cw-legend{ display:flex; gap:16px; flex-wrap:wrap; justify-content:center; margin-bottom:20px; font-size:12px; color:var(--muted); }
.cw-legend .dot{ display:inline-block; width:10px; height:10px; border-radius:3px; margin-right:6px; vertical-align:middle; }
.dot.avail{ background:var(--surface-2); border:1px solid var(--border); }
.dot.premium{ background:var(--surface-2); border:1px solid var(--gold); }
.dot.chosen{ background:var(--accent); }
.dot.booked{ background:#232A42; }

.cw-seat-summary{ display:flex; align-items:center; gap:20px; background:var(--surface); border:1px solid var(--border); border-radius:14px; padding:16px 20px; flex-wrap:wrap; }
.cw-summary-label{ font-size:11px; color:var(--muted); text-transform:uppercase; letter-spacing:1px; margin-bottom:4px; }
.cw-summary-value{ font-family:var(--mono); font-size:13px; }
.cw-summary-price{ margin-left:auto; text-align:right; }
.cw-summary-total{ font-family:var(--display); font-size:26px; color:var(--gold); }

.cw-cta{ background:var(--accent); color:#0B0F1A; border:none; font-family:var(--body); font-weight:700; font-size:14px;
  padding:12px 22px; border-radius:10px; cursor:pointer; white-space:nowrap; }
.cw-cta:disabled{ opacity:.4; cursor:not-allowed; }
.cw-cta.ghost{ background:none; border:1px solid var(--accent-2); color:var(--accent-2); margin-top:18px; }
.cw-cta.compact{ padding:10px 18px; font-size:13px; align-self:flex-end; }

.cw-summary-box{ background:var(--surface); border:1px solid var(--border); border-radius:14px; padding:16px 20px; margin-bottom:20px; }
.cw-summary-box-row{ display:flex; justify-content:space-between; padding:7px 0; border-bottom:1px dashed var(--border); font-size:13px; }
.cw-summary-box-row:last-child{ border-bottom:none; }
.cw-summary-box-row.total strong{ color:var(--gold); font-family:var(--display); font-size:18px; }

.cw-form{ display:flex; flex-direction:column; gap:14px; max-width:420px; }
.cw-form.row{ flex-direction:row; flex-wrap:wrap; max-width:none; align-items:flex-end; }
.cw-form.row label{ flex:1 1 150px; }
.cw-form label{ display:flex; flex-direction:column; gap:6px; font-size:12px; color:var(--muted); font-weight:600; }
.cw-form input, .cw-form select{ background:var(--surface-2); border:1px solid var(--border); color:var(--text); padding:10px 12px;
  border-radius:8px; font-family:var(--body); font-size:14px; }
.cw-form input:focus, .cw-form select:focus{ outline:2px solid var(--accent-2); outline-offset:1px; }

.cw-ticket{ display:flex; background:var(--surface); border:1px solid var(--border); border-radius:16px; overflow:hidden; max-width:520px; }
.cw-ticket-main{ flex:1; padding:20px 22px; }
.cw-ticket-film{ font-family:var(--display); font-size:24px; margin-bottom:10px; color:var(--accent-2); }
.cw-ticket-row{ display:flex; justify-content:space-between; font-size:13px; padding:4px 0; }
.cw-ticket-row span{ color:var(--muted); }
.cw-ticket-stub{ width:130px; border-left:2px dashed var(--border); display:flex; flex-direction:column; align-items:center;
  justify-content:center; gap:8px; background:var(--surface-2); padding:16px 10px; }
.cw-ticket-stub-code{ font-family:var(--mono); font-size:12px; writing-mode:vertical-rl; letter-spacing:2px; color:var(--accent); }
.cw-ticket-stub-total{ font-family:var(--display); font-size:20px; color:var(--gold); }

.cw-lookup{ display:flex; flex-direction:column; gap:6px; font-size:12px; color:var(--muted); font-weight:600; max-width:320px; margin-bottom:18px; }
.cw-lookup input{ background:var(--surface-2); border:1px solid var(--border); color:var(--text); padding:10px 12px; border-radius:8px; font-size:14px; }
.cw-booking-list{ display:flex; flex-direction:column; gap:10px; }
.cw-booking-row{ display:flex; justify-content:space-between; align-items:center; background:var(--surface); border:1px solid var(--border);
  border-radius:12px; padding:12px 16px; }
.cw-booking-row-title{ font-weight:700; font-size:14px; }
.cw-booking-row-right{ display:flex; align-items:center; gap:14px; }
.cw-price-tag{ font-family:var(--mono); color:var(--gold); font-size:13px; }
.cw-link-btn{ background:none; border:none; color:var(--accent-2); font-weight:600; font-size:12px; cursor:pointer; }
.cw-link-btn.danger{ color:var(--accent); }

.cw-staff-tabs{ display:flex; gap:8px; margin-bottom:22px; flex-wrap:wrap; }
.cw-staff-tabs button{ background:var(--surface); border:1px solid var(--border); color:var(--muted); padding:8px 16px; border-radius:999px;
  font-weight:600; font-size:13px; cursor:pointer; }
.cw-staff-tabs button.active{ color:#0B0F1A; background:var(--accent-2); border-color:var(--accent-2); }

.cw-stat-grid{ display:grid; grid-template-columns:repeat(auto-fit, minmax(160px,1fr)); gap:14px; }
.cw-stat-card{ background:var(--surface); border:1px solid var(--border); border-radius:14px; padding:18px; }
.cw-stat-label{ font-size:11px; color:var(--muted); text-transform:uppercase; letter-spacing:1px; margin-bottom:8px; }
.cw-stat-value{ font-family:var(--display); font-size:32px; color:var(--accent-2); }

.cw-table{ display:flex; flex-direction:column; border:1px solid var(--border); border-radius:12px; overflow:hidden; margin-bottom:8px; }
.cw-table-head, .cw-table-row{ display:grid; grid-template-columns:1.4fr 1.3fr 1fr .8fr .8fr .8fr .9fr; gap:8px; padding:10px 14px; align-items:center; font-size:12px; }
.cw-table-head{ background:var(--surface-2); color:var(--muted); text-transform:uppercase; letter-spacing:.5px; font-size:10px; }
.cw-table-row{ border-top:1px solid var(--border); background:var(--surface); }
.cw-mini-input{ width:60px; background:var(--surface-2); border:1px solid var(--border); color:var(--text); border-radius:6px; padding:4px 6px; font-family:var(--mono); font-size:12px; }
.cw-toggle{ background:#232A42; border:1px solid var(--border); color:var(--muted); font-size:11px; padding:5px 10px; border-radius:999px; cursor:pointer; font-weight:600; }
.cw-toggle.on{ background:rgba(0,217,192,.15); color:var(--accent-2); border-color:var(--accent-2); }
.cw-status{ text-transform:capitalize; font-weight:700; font-size:11px; }
.cw-status.confirmed{ color:var(--accent-2); }
.cw-status.cancelled{ color:var(--accent); }

@media (max-width: 720px){
  .cw-table-head, .cw-table-row{ grid-template-columns:1fr 1fr; }
  .cw-table-head span:nth-child(n+3), .cw-table-row span:nth-child(n+3){ display:none; }
}
`;
