(() => {
  'use strict';

  /* -------------------------------------------------------------------------
     Catalog Data — Movies, Shows, Routing & Workflow Stages
  ------------------------------------------------------------------------- */
  const LANGUAGES = ['Tamil', 'English', 'Malayalam', 'Kannada', 'Telugu', 'Hindi'];

  const MOVIES = [
    // Tamil
    { id: 'MV-TA-01', name: 'Leo', genre: 'Action', language: 'Tamil', duration: '2h 44m', rating: 'UA' },
    { id: 'MV-TA-02', name: 'Vikram', genre: 'Action Thriller', language: 'Tamil', duration: '2h 55m', rating: 'UA' },
    { id: 'MV-TA-03', name: 'Jailer', genre: 'Action Comedy', language: 'Tamil', duration: '2h 48m', rating: 'UA' },
    { id: 'MV-TA-04', name: 'Ponniyin Selvan: I', genre: 'Historical Drama', language: 'Tamil', duration: '2h 47m', rating: 'UA' },
    { id: 'MV-TA-05', name: 'Amaran', genre: 'Biographical War', language: 'Tamil', duration: '2h 49m', rating: 'UA' },

    // English
    { id: 'MV-EN-01', name: 'Interstellar', genre: 'Sci-Fi', language: 'English', duration: '2h 49m', rating: 'PG-13' },
    { id: 'MV-EN-02', name: 'Dune: Part Two', genre: 'Sci-Fi Adventure', language: 'English', duration: '2h 46m', rating: 'PG-13' },
    { id: 'MV-EN-03', name: 'Inception', genre: 'Sci-Fi Thriller', language: 'English', duration: '2h 28m', rating: 'PG-13' },
    { id: 'MV-EN-04', name: 'Oppenheimer', genre: 'Biography Drama', language: 'English', duration: '3h 00m', rating: 'R' },
    { id: 'MV-EN-05', name: 'The Dark Knight', genre: 'Action Crime', language: 'English', duration: '2h 32m', rating: 'PG-13' },

    // Malayalam
    { id: 'MV-ML-01', name: 'Manjummel Boys', genre: 'Survival Thriller', language: 'Malayalam', duration: '2h 15m', rating: 'U' },
    { id: 'MV-ML-02', name: 'Premalu', genre: 'Romantic Comedy', language: 'Malayalam', duration: '2h 36m', rating: 'U' },
    { id: 'MV-ML-03', name: 'Aavesham', genre: 'Action Comedy', language: 'Malayalam', duration: '2h 35m', rating: 'UA' },
    { id: 'MV-ML-04', name: 'Drishyam', genre: 'Crime Thriller', language: 'Malayalam', duration: '2h 40m', rating: 'U' },
    { id: 'MV-ML-05', name: 'Bramayugam', genre: 'Folk Horror', language: 'Malayalam', duration: '2h 19m', rating: 'UA' },

    // Kannada
    { id: 'MV-KN-01', name: 'K.G.F: Chapter 2', genre: 'Action Drama', language: 'Kannada', duration: '2h 48m', rating: 'UA' },
    { id: 'MV-KN-02', name: 'Kantara', genre: 'Action Folklore', language: 'Kannada', duration: '2h 28m', rating: 'UA' },
    { id: 'MV-KN-03', name: '777 Charlie', genre: 'Adventure Drama', language: 'Kannada', duration: '2h 44m', rating: 'UA' },
    { id: 'MV-KN-04', name: 'Sapta Sagaradaache Ello', genre: 'Romantic Drama', language: 'Kannada', duration: '2h 22m', rating: 'UA' },
    { id: 'MV-KN-05', name: 'Ugramm', genre: 'Action Thriller', language: 'Kannada', duration: '2h 15m', rating: 'UA' },

    // Telugu
    { id: 'MV-TE-01', name: 'RRR', genre: 'Action Epic', language: 'Telugu', duration: '3h 07m', rating: 'UA' },
    { id: 'MV-TE-02', name: 'Baahubali 2: The Conclusion', genre: 'Epic Fantasy', language: 'Telugu', duration: '2h 47m', rating: 'UA' },
    { id: 'MV-TE-03', name: 'Kalki 2898 AD', genre: 'Sci-Fi Epic', language: 'Telugu', duration: '3h 01m', rating: 'UA' },
    { id: 'MV-TE-04', name: 'Pushpa 2: The Rule', genre: 'Action Drama', language: 'Telugu', duration: '3h 20m', rating: 'UA' },
    { id: 'MV-TE-05', name: 'Salaar', genre: 'Action Thriller', language: 'Telugu', duration: '2h 55m', rating: 'A' },

    // Hindi
    { id: 'MV-HI-01', name: 'Jawan', genre: 'Action Thriller', language: 'Hindi', duration: '2h 49m', rating: 'UA' },
    { id: 'MV-HI-02', name: 'Pathaan', genre: 'Spy Action', language: 'Hindi', duration: '2h 26m', rating: 'UA' },
    { id: 'MV-HI-03', name: '3 Idiots', genre: 'Comedy Drama', language: 'Hindi', duration: '2h 50m', rating: 'UA' },
    { id: 'MV-HI-04', name: 'Dangal', genre: 'Sports Drama', language: 'Hindi', duration: '2h 41m', rating: 'U' },
    { id: 'MV-HI-05', name: 'Stree 2', genre: 'Horror Comedy', language: 'Hindi', duration: '2h 27m', rating: 'UA' },
  ];

  const THEATRES = [
    { theatre: 'CineWave Grand Hall', location: 'Downtown', showType: 'Premium', price: 16.5, times: ['4:30 PM', '7:30 PM'] },
    { theatre: 'CineWave Riverside 4', location: 'Riverside', showType: 'Regular', price: 11.0, times: ['2:00 PM', '9:45 PM'] },
    { theatre: 'CineWave IMAX Dome', location: 'Uptown', showType: 'IMAX', price: 19.5, times: ['6:15 PM', '9:15 PM'] },
  ];

  const SHOW_DATES = ['2026-12-21', '2026-12-22', '2026-12-23'];
  const SEAT_AVAILABILITY_PRESETS = [6, 22, 31, 3, 28, 9, 14, 18, 25, 11];

  const SHOWS = MOVIES.flatMap((movie, index) => {
    const primary = THEATRES[index % THEATRES.length];
    const secondary = THEATRES[(index + 1) % THEATRES.length];
    const dateA = SHOW_DATES[index % SHOW_DATES.length];
    const dateB = SHOW_DATES[(index + 1) % SHOW_DATES.length];
    const availA = SEAT_AVAILABILITY_PRESETS[index % SEAT_AVAILABILITY_PRESETS.length];
    const availB = SEAT_AVAILABILITY_PRESETS[(index + 4) % SEAT_AVAILABILITY_PRESETS.length];

    return [
      {
        id: `SH-${String(index * 2 + 101).padStart(3, '0')}`,
        movieId: movie.id,
        theatre: primary.theatre,
        location: primary.location,
        showType: primary.showType,
        date: dateA,
        time: primary.times[index % primary.times.length],
        totalSeats: 40,
        availableSeats: availA,
        price: primary.price,
      },
      {
        id: `SH-${String(index * 2 + 102).padStart(3, '0')}`,
        movieId: movie.id,
        theatre: secondary.theatre,
        location: secondary.location,
        showType: secondary.showType,
        date: dateB,
        time: secondary.times[(index + 1) % secondary.times.length],
        totalSeats: 40,
        availableSeats: availB,
        price: secondary.price,
      },
    ];
  });

  const ROUTES = {
    Regular: 'Regular Booking',
    Premium: 'Premium ShowQueue',
    IMAX: 'IMAX Booking',
  };

  const STAGES = [
    'Initial Stage',
    'Availability',
    'Approval',
    'Booking Execution',
  ];

  const MAX_TICKETS_PER_REQUEST = 10;
  const SEAT_ROWS = ['A', 'B', 'C', 'D'];
  const EMAIL_REGEX = /^\S+@\S+\.\S+$/;

  /* -------------------------------------------------------------------------
     State Management
  ------------------------------------------------------------------------- */
  let state = createInitialState();
  let errors = {};
  let resolutionTimer = null;

  function createInitialState() {
    return {
      caseId: `CW-${Math.floor(10000 + Math.random() * 89999)}`,
      createdAt: new Date(),
      stage: 1,
      step: 'capture',
      customerName: '',
      customerEmail: '',
      selectedLanguage: 'All',
      movieId: '',
      showId: '',
      numberOfTickets: 2,
      seatsSelected: [],
      takenSeats: new Set(),
      availabilityPass: null,
      confirmationStatus: 'Pending',
      bookingStatus: 'Not Started',
      queue: null,
      resolved: false,
      terminal: null, // 'rejected' | 'insufficient' | null
      emailSent: false,
    };
  }

  /* -------------------------------------------------------------------------
     Helpers
  ------------------------------------------------------------------------- */
  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getMovie(id) {
    return MOVIES.find((movie) => movie.id === id) || null;
  }

  function getShow(id) {
    return SHOWS.find((show) => show.id === id) || null;
  }

  function showsForMovie(movieId) {
    return SHOWS.filter((show) => show.movieId === movieId);
  }

  function routeFor(showType) {
    return ROUTES[showType] || 'Standard ShowQueue';
  }

  function formatCurrency(amount) {
    return `$${amount.toFixed(2)}`;
  }

  function getSlaDates(created) {
    const goal = new Date(created.getTime() + 24 * 60 * 60 * 1000);
    const deadline = new Date(created.getTime() + 48 * 60 * 60 * 1000);
    const fmt = (date) =>
      date.toLocaleString(undefined, {
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
      });
    return { goal: fmt(goal), deadline: fmt(deadline) };
  }

  function generateTakenSeats(show) {
    const seatsPerRow = Math.floor(show.totalSeats / SEAT_ROWS.length);
    const takenCount = Math.max(0, show.totalSeats - show.availableSeats);
    const allSeats = [];

    SEAT_ROWS.forEach((row) => {
      for (let col = 1; col <= seatsPerRow; col += 1) {
        allSeats.push(`${row}${col}`);
      }
    });

    let seed = show.id.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    const shuffled = [...allSeats].sort(() => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280 - 0.5;
    });

    return new Set(shuffled.slice(0, takenCount));
  }

  function statusChipClass(label) {
    return String(label || 'pending').toLowerCase().replace(/\s+/g, '');
  }

  /* -------------------------------------------------------------------------
     Render Root
  ------------------------------------------------------------------------- */
  const app = document.getElementById('app');

  function render() {
    app.innerHTML = '';
    app.appendChild(renderMarquee());
    app.appendChild(renderTracker());

    const layout = document.createElement('div');
    layout.className = 'layout';

    const main = document.createElement('main');
    main.className = 'panel';
    main.appendChild(renderStageContent());

    layout.appendChild(main);
    layout.appendChild(renderCasePanel());
    app.appendChild(layout);
    app.appendChild(renderFooter());
  }

  function renderMarquee() {
    const header = document.createElement('header');
    header.className = 'marquee brand-lit';
    header.innerHTML = `
      <div class="marquee-frame">
        <p class="brand">CineWave Entertainment</p>
        <p class="tagline">Movie ticket booking, from request to resolved case</p>
      </div>
    `;
    return header;
  }

  function renderTracker() {
    const nav = document.createElement('nav');
    nav.className = 'tracker';
    nav.setAttribute('aria-label', 'Booking workflow stages');

    STAGES.forEach((name, index) => {
      const stageNumber = index + 1;
      const stub = document.createElement('div');
      const isActive = stageNumber === state.stage && !state.resolved;
      const isDone = stageNumber < state.stage || (state.resolved && stageNumber <= STAGES.length);

      stub.className = `stub${isActive ? ' active' : ''}${isDone ? ' done' : ''}`;
      if (isActive) {
        stub.setAttribute('aria-current', 'step');
      }
      stub.innerHTML = `
        <div class="stub-num">Stage ${stageNumber}</div>
        <div class="stub-name">${escapeHtml(name)}</div>
      `;
      nav.appendChild(stub);
    });

    return nav;
  }

  function renderCasePanel() {
    const aside = document.createElement('aside');
    aside.className = 'case-panel';
    aside.setAttribute('aria-label', 'Case summary');

    const sla = getSlaDates(state.createdAt);
    const confChip = statusChipClass(state.confirmationStatus);
    const bookChip = statusChipClass(state.bookingStatus);

    aside.innerHTML = `
      <h4>Case ${escapeHtml(state.caseId)}</h4>
      <div class="cp-row"><span class="k">Case type</span><span>Movie Ticket Request</span></div>
      <div class="cp-row"><span class="k">Stage</span><span>${escapeHtml(STAGES[state.stage - 1])}</span></div>
      <div class="cp-row"><span class="k">Confirmation</span><span class="chip ${confChip}">${escapeHtml(state.confirmationStatus)}</span></div>
      <div class="cp-row"><span class="k">Booking status</span><span class="chip ${bookChip}">${escapeHtml(state.bookingStatus)}</span></div>
      <div class="cp-row"><span class="k">Routed queue</span><span>${escapeHtml(state.queue || '—')}</span></div>
      <div class="cp-row"><span class="k">SLA goal</span><span>${escapeHtml(sla.goal)}</span></div>
      <div class="cp-row"><span class="k">SLA deadline</span><span>${escapeHtml(sla.deadline)}</span></div>
      <div class="cp-row">
        <span class="k">SLA status</span>
        <span class="chip ${state.resolved ? 'ontrack' : 'pending'}">${state.resolved ? 'Resolved — On Track' : 'In Progress'}</span>
      </div>
    `;

    return aside;
  }

  function renderFooter() {
    const footer = document.createElement('footer');
    footer.className = 'footer-note';
    footer.innerHTML = `
      Movie Ticket Request · CineWave Entertainment &nbsp;·&nbsp;
      <button type="button" class="link-btn" data-action="reset">Start a new booking</button>
    `;

    footer.querySelector('[data-action="reset"]').addEventListener('click', resetApp);
    return footer;
  }

  /* -------------------------------------------------------------------------
     Stage Router
  ------------------------------------------------------------------------- */
  function renderStageContent() {
    if (state.terminal === 'rejected') return renderTerminalRejected();
    if (state.terminal === 'insufficient') return renderTerminalInsufficient();
    if (state.stage === 1) return renderStageCapture();
    if (state.stage === 2 && state.step === 'check') return renderStageAvailability();
    if (state.stage === 2 && state.step === 'seats') return renderStageSelectSeats();
    if (state.stage === 3) return renderStageConfirmation();
    if (state.stage === 4 && state.step === 'process') return renderStageProcessBooking();
    if (state.stage === 4 && state.step === 'ticket') return renderStageTicket();
    return document.createElement('div');
  }

  /* ---------- Stage 1: Capture Ticket Request ---------- */
  function renderStageCapture() {
    const el = document.createElement('div');
    const filteredMovies =
      state.selectedLanguage === 'All'
        ? MOVIES
        : MOVIES.filter((movie) => movie.language === state.selectedLanguage);

    const languageOptions = LANGUAGES.map(
      (lang) =>
        `<option value="${escapeHtml(lang)}"${state.selectedLanguage === lang ? ' selected' : ''}>${escapeHtml(lang)}</option>`
    ).join('');

    const movieOptions = filteredMovies
      .map(
        (movie) =>
          `<option value="${escapeHtml(movie.id)}"${state.movieId === movie.id ? ' selected' : ''}>${escapeHtml(movie.name)} — ${escapeHtml(movie.genre)} · ${escapeHtml(movie.language)} (${escapeHtml(movie.duration)})</option>`
      )
      .join('');

    const availableShows = state.movieId ? showsForMovie(state.movieId) : [];
    const showOptions = availableShows
      .map(
        (show) =>
          `<option value="${escapeHtml(show.id)}"${state.showId === show.id ? ' selected' : ''}>${escapeHtml(show.theatre)} · ${escapeHtml(show.showType)} · ${escapeHtml(show.date)} ${escapeHtml(show.time)}</option>`
      )
      .join('');

    el.innerHTML = `
      <h2>Capture Ticket Request</h2>
      <p class="sub">Tell us who is booking and choose from Tamil, English, Malayalam, Kannada, Telugu, or Hindi movies.</p>

      <form id="capture-form" novalidate>
        <div class="row2">
          <div class="field${errors.customerName ? ' error' : ''}">
            <label for="f-name">Customer name</label>
            <input id="f-name" type="text" autocomplete="name" placeholder="Jordan Ellis" value="${escapeHtml(state.customerName)}">
            ${errors.customerName ? `<div class="field-error-msg">${escapeHtml(errors.customerName)}</div>` : ''}
          </div>
          <div class="field${errors.customerEmail ? ' error' : ''}">
            <label for="f-email">Customer email</label>
            <input id="f-email" type="email" autocomplete="email" placeholder="jordan@email.com" value="${escapeHtml(state.customerEmail)}">
            ${errors.customerEmail ? `<div class="field-error-msg">${escapeHtml(errors.customerEmail)}</div>` : ''}
          </div>
        </div>

        <div class="row2">
          <div class="field">
            <label for="f-lang">Language</label>
            <select id="f-lang">
              <option value="All"${state.selectedLanguage === 'All' ? ' selected' : ''}>All Languages (${MOVIES.length} movies)</option>
              ${languageOptions}
            </select>
          </div>

          <div class="field${errors.movieId ? ' error' : ''}">
            <label for="f-movie">Movie (${filteredMovies.length} available)</label>
            <select id="f-movie">
              <option value="">Select a movie…</option>
              ${movieOptions}
            </select>
            ${errors.movieId ? `<div class="field-error-msg">${escapeHtml(errors.movieId)}</div>` : ''}
          </div>
        </div>

        <div class="field${errors.showId ? ' error' : ''}">
          <label for="f-show">Show</label>
          <select id="f-show"${!state.movieId ? ' disabled' : ''}>
            <option value="">${state.movieId ? 'Select a show…' : 'Choose a movie first'}</option>
            ${showOptions}
          </select>
          ${errors.showId ? `<div class="field-error-msg">${escapeHtml(errors.showId)}</div>` : ''}
        </div>

        <div class="field${errors.numberOfTickets ? ' error' : ''}" style="max-width: 200px;">
          <label for="f-tix">Number of tickets</label>
          <input id="f-tix" type="number" min="1" max="${MAX_TICKETS_PER_REQUEST}" value="${escapeHtml(state.numberOfTickets)}">
          ${errors.numberOfTickets ? `<div class="field-error-msg">${escapeHtml(errors.numberOfTickets)}</div>` : ''}
        </div>

        <div class="btn-row">
          <button type="submit" class="btn btn-primary">Submit request</button>
        </div>
      </form>
    `;

    el.querySelector('#f-name').addEventListener('input', (event) => {
      state.customerName = event.target.value;
    });
    el.querySelector('#f-email').addEventListener('input', (event) => {
      state.customerEmail = event.target.value;
    });
    el.querySelector('#f-lang').addEventListener('change', (event) => {
      state.selectedLanguage = event.target.value;
      const currentMovie = getMovie(state.movieId);
      if (state.selectedLanguage !== 'All' && currentMovie && currentMovie.language !== state.selectedLanguage) {
        state.movieId = '';
        state.showId = '';
        state.seatsSelected = [];
      }
      render();
    });
    el.querySelector('#f-movie').addEventListener('change', (event) => {
      state.movieId = event.target.value;
      state.showId = '';
      state.seatsSelected = [];
      render();
    });
    el.querySelector('#f-show').addEventListener('change', (event) => {
      state.showId = event.target.value;
      state.seatsSelected = [];
    });
    el.querySelector('#f-tix').addEventListener('input', (event) => {
      const parsed = parseInt(event.target.value, 10);
      state.numberOfTickets = Number.isNaN(parsed) ? 0 : parsed;
    });
    el.querySelector('#capture-form').addEventListener('submit', (event) => {
      event.preventDefault();
      submitCapture();
    });

    return el;
  }

  function submitCapture() {
    errors = {};

    if (!state.customerName.trim()) {
      errors.customerName = 'Customer name is required.';
    }
    if (!state.customerEmail.trim() || !EMAIL_REGEX.test(state.customerEmail.trim())) {
      errors.customerEmail = 'Enter a valid email address.';
    }
    if (!state.movieId) {
      errors.movieId = 'Select a movie.';
    }
    if (!state.showId) {
      errors.showId = 'Select a show.';
    }
    if (!Number.isInteger(state.numberOfTickets) || state.numberOfTickets < 1 || state.numberOfTickets > MAX_TICKETS_PER_REQUEST) {
      errors.numberOfTickets = `Enter between 1 and ${MAX_TICKETS_PER_REQUEST} tickets.`;
    }

    if (Object.keys(errors).length > 0) {
      render();
      return;
    }

    state.customerName = state.customerName.trim();
    state.customerEmail = state.customerEmail.trim();
    const show = getShow(state.showId);
    state.takenSeats = generateTakenSeats(show);
    state.seatsSelected = [];
    state.stage = 2;
    state.step = 'check';
    render();
  }

  /* ---------- Stage 2A: Check Show Availability ---------- */
  function renderStageAvailability() {
    const el = document.createElement('div');
    const movie = getMovie(state.movieId);
    const show = getShow(state.showId);
    const pass = state.numberOfTickets <= show.availableSeats;
    state.availabilityPass = pass;

    el.innerHTML = `
      <h2>Check Show Availability</h2>
      <p class="sub">Business rule: <em>Check Seat Availability</em> — compares tickets requested against seats available.</p>

      <div class="check-card">
        <div class="check-row"><span class="k">Movie</span><span>${escapeHtml(movie.name)} (${escapeHtml(movie.language)})</span></div>
        <div class="check-row"><span class="k">Show</span><span>${escapeHtml(show.theatre)} · ${escapeHtml(show.date)} ${escapeHtml(show.time)}</span></div>
        <div class="check-row"><span class="k">Show type</span><span>${escapeHtml(show.showType)}</span></div>
        <div class="check-row"><span class="k">Ticket price</span><span>${formatCurrency(show.price)}</span></div>
        <div class="check-row"><span class="k">Tickets requested</span><span>${state.numberOfTickets}</span></div>
        <div class="check-row"><span class="k">Available seats</span><span>${show.availableSeats}</span></div>
        <div class="verdict ${pass ? 'pass' : 'fail'}" role="status">
          ${pass
            ? `Number of Tickets (${state.numberOfTickets}) ≤ Available Seats (${show.availableSeats}) — booking may continue.`
            : `Number of Tickets (${state.numberOfTickets}) exceeds Available Seats (${show.availableSeats}) — insufficient seats available.`}
        </div>
      </div>

      <div class="btn-row">
        <button type="button" class="btn btn-ghost" data-action="back">Modify request</button>
        <button type="button" class="btn btn-primary" data-action="continue"${pass ? '' : ' disabled'}>Continue to seat selection</button>
      </div>
    `;

    el.querySelector('[data-action="back"]').addEventListener('click', () => {
      state.stage = 1;
      render();
    });
    el.querySelector('[data-action="continue"]').addEventListener('click', () => {
      if (!state.availabilityPass) {
        state.terminal = 'insufficient';
      } else {
        state.step = 'seats';
      }
      render();
    });

    return el;
  }

  /* ---------- Stage 2B: Select Seats ---------- */
  function renderStageSelectSeats() {
    const el = document.createElement('div');
    const movie = getMovie(state.movieId);
    const show = getShow(state.showId);
    const seatsPerRow = Math.floor(show.totalSeats / SEAT_ROWS.length);
    const enough = state.seatsSelected.length === state.numberOfTickets;

    let seatMapHtml = '<div class="seat-map" role="group" aria-label="Theater seating map">';
    SEAT_ROWS.forEach((row) => {
      seatMapHtml += `<div class="seat-row"><span class="row-label" aria-hidden="true">${row}</span>`;
      for (let col = 1; col <= seatsPerRow; col += 1) {
        const id = `${row}${col}`;
        const taken = state.takenSeats.has(id);
        const selected = state.seatsSelected.includes(id);
        const cls = taken ? 'taken' : selected ? 'selected' : 'avail';
        seatMapHtml += `<button type="button" class="seat ${cls}" data-seat="${id}" aria-label="Seat ${id}${taken ? ' (taken)' : selected ? ' (selected)' : ' (available)'}" aria-pressed="${selected}"${taken ? ' disabled' : ''}></button>`;
      }
      seatMapHtml += '</div>';
    });
    seatMapHtml += '</div>';

    el.innerHTML = `
      <h2>Select Seats</h2>
      <p class="sub">Choose ${state.numberOfTickets} seat${state.numberOfTickets > 1 ? 's' : ''} for ${escapeHtml(movie.name)}.</p>
      <div class="screen-bar">S C R E E N</div>
      ${seatMapHtml}
      <div class="seat-legend">
        <span><span class="legend-swatch avail"></span>Available</span>
        <span><span class="legend-swatch selected"></span>Selected</span>
        <span><span class="legend-swatch taken"></span>Taken</span>
      </div>
      <p class="helptext" role="status">
        Selected ${state.seatsSelected.length} of ${state.numberOfTickets} — ${escapeHtml(state.seatsSelected.join(', ') || 'none yet')}
      </p>
      <div class="btn-row">
        <button type="button" class="btn btn-ghost" data-action="back">Back</button>
        <button type="button" class="btn btn-primary" data-action="continue"${enough ? '' : ' disabled'}>Continue to approval</button>
      </div>
    `;

    el.querySelectorAll('.seat.avail, .seat.selected').forEach((seatButton) => {
      seatButton.addEventListener('click', () => toggleSeat(seatButton.dataset.seat));
    });
    el.querySelector('[data-action="back"]').addEventListener('click', () => {
      state.step = 'check';
      render();
    });
    el.querySelector('[data-action="continue"]').addEventListener('click', () => {
      state.stage = 3;
      render();
    });

    return el;
  }

  function toggleSeat(seatId) {
    const index = state.seatsSelected.indexOf(seatId);
    if (index > -1) {
      state.seatsSelected.splice(index, 1);
    } else if (state.seatsSelected.length < state.numberOfTickets) {
      state.seatsSelected.push(seatId);
    }
    render();
  }

  /* ---------- Stage 3: Customer Confirmation ---------- */
  function renderStageConfirmation() {
    const el = document.createElement('div');
    const movie = getMovie(state.movieId);
    const show = getShow(state.showId);
    const total = state.numberOfTickets * show.price;

    el.innerHTML = `
      <h2>Customer Confirmation</h2>
      <p class="sub">Review the booking below, then confirm to move to Booking Execution.</p>

      <div class="summary-line"><span class="k">Customer</span><span>${escapeHtml(state.customerName)}</span></div>
      <div class="summary-line"><span class="k">Email</span><span>${escapeHtml(state.customerEmail)}</span></div>
      <div class="summary-line"><span class="k">Movie</span><span>${escapeHtml(movie.name)} (${escapeHtml(movie.language)})</span></div>
      <div class="summary-line"><span class="k">Theatre</span><span>${escapeHtml(show.theatre)}</span></div>
      <div class="summary-line"><span class="k">Show</span><span>${escapeHtml(show.date)} · ${escapeHtml(show.time)} · ${escapeHtml(show.showType)}</span></div>
      <div class="summary-line"><span class="k">Seats</span><span>${escapeHtml(state.seatsSelected.join(', '))}</span></div>
      <div class="summary-line"><span class="k">Ticket price</span><span>${formatCurrency(show.price)} × ${state.numberOfTickets}</span></div>
      <div class="summary-line total"><span class="k">Total booking cost</span><span>${formatCurrency(total)}</span></div>

      <div class="btn-row">
        <button type="button" class="btn btn-reject" data-action="reject">Reject</button>
        <button type="button" class="btn btn-primary" data-action="confirm">Confirm booking</button>
      </div>
    `;

    el.querySelector('[data-action="reject"]').addEventListener('click', () => {
      state.confirmationStatus = 'Rejected';
      state.terminal = 'rejected';
      render();
    });
    el.querySelector('[data-action="confirm"]').addEventListener('click', () => {
      state.confirmationStatus = 'Confirmed';
      state.stage = 4;
      state.step = 'process';
      state.queue = routeFor(show.showType);
      render();
    });

    return el;
  }

  /* ---------- Stage 4A: Process Booking ---------- */
  function renderStageProcessBooking() {
    const el = document.createElement('div');
    const show = getShow(state.showId);
    const total = state.numberOfTickets * show.price;

    el.innerHTML = `
      <h2>Process Booking</h2>
      <p class="sub">Business rule: <em>Route Booking by Show Type</em> — this show type routes to a dedicated queue.</p>

      <div class="check-card">
        <div class="check-row"><span class="k">Show type</span><span>${escapeHtml(show.showType)}</span></div>
        <div class="check-row"><span class="k">Routed to</span><span>${escapeHtml(state.queue)}</span></div>
        <div class="check-row"><span class="k">Ticket price</span><span>${formatCurrency(show.price)}</span></div>
        <div class="check-row"><span class="k">Total booking cost</span><span>${formatCurrency(total)}</span></div>
        <div class="check-row"><span class="k">Booking status</span><span>${escapeHtml(state.bookingStatus)}</span></div>
      </div>

      <div class="btn-row">
        <button type="button" class="btn btn-primary" data-action="process">Process booking</button>
      </div>
    `;

    el.querySelector('[data-action="process"]').addEventListener('click', processBooking);
    return el;
  }

  function processBooking() {
    state.bookingStatus = 'Booked';
    state.step = 'ticket';
    render();

    window.clearTimeout(resolutionTimer);
    resolutionTimer = window.setTimeout(() => {
      state.resolved = true;
      state.emailSent = true;
      render();
    }, 550);
  }

  /* ---------- Stage 4B: Generate Ticket & Completion ---------- */
  function renderStageTicket() {
    const el = document.createElement('div');
    const movie = getMovie(state.movieId);
    const show = getShow(state.showId);
    const total = state.numberOfTickets * show.price;

    el.innerHTML = `
      <h2>Generate Ticket &amp; Completion</h2>
      <p class="sub" role="status">${state.resolved ? 'Case resolved — ticket generated and confirmation email sent.' : 'Finalizing booking…'}</p>

      <div class="ticket">
        <div class="ticket-main">
          <h3>${escapeHtml(movie.name)}</h3>
          <div class="meta">${escapeHtml(movie.language)} · ${escapeHtml(show.theatre)} · ${escapeHtml(show.location)}</div>
          <div class="ticket-grid">
            <div><div class="k">Show date</div><div class="v">${escapeHtml(show.date)}</div></div>
            <div><div class="k">Show time</div><div class="v">${escapeHtml(show.time)}</div></div>
            <div><div class="k">Show type</div><div class="v">${escapeHtml(show.showType)}</div></div>
            <div><div class="k">Seats</div><div class="v">${escapeHtml(state.seatsSelected.join(', '))}</div></div>
            <div><div class="k">Tickets</div><div class="v">${state.numberOfTickets}</div></div>
            <div><div class="k">Total cost</div><div class="v">${formatCurrency(total)}</div></div>
          </div>
        </div>
        <div class="ticket-stub-side">${escapeHtml(state.caseId)}</div>
      </div>

      ${state.resolved ? renderEmailPreview(movie, show, total) : ''}

      <div class="btn-row">
        <button type="button" class="btn btn-ghost" data-action="print">Print ticket</button>
        <button type="button" class="btn btn-primary" data-action="new">Start a new booking</button>
      </div>
    `;

    el.querySelector('[data-action="print"]').addEventListener('click', () => window.print());
    el.querySelector('[data-action="new"]').addEventListener('click', resetApp);
    return el;
  }

  function renderEmailPreview(movie, show, total) {
    const body = [
      `Dear ${state.customerName},`,
      '',
      'Your movie ticket booking has been successfully confirmed.',
      '',
      `Movie: ${movie.name} (${movie.language})`,
      `Theatre: ${show.theatre}`,
      `Show Date: ${show.date}`,
      `Show Time: ${show.time}`,
      `Seats: ${state.seatsSelected.join(', ')}`,
      `Number of Tickets: ${state.numberOfTickets}`,
      `Total Cost: ${formatCurrency(total)}`,
      '',
      'Thank you for choosing CineWave Entertainment.',
      '',
      'Regards,',
      'CineWave Entertainment',
    ].join('\n');

    return `
      <div class="email-card">
        <div class="email-head">
          To: <b>${escapeHtml(state.customerEmail)}</b> &nbsp;·&nbsp; Subject: <b>Movie Ticket Booking Confirmation</b>
        </div>
        <div class="email-body">${escapeHtml(body)}</div>
      </div>
    `;
  }

  /* ---------- Terminal States ---------- */
  function renderTerminalInsufficient() {
    const el = document.createElement('div');
    el.innerHTML = `
      <div class="notice">
        <h2>Booking cannot proceed</h2>
        <p style="margin: 0 0 4px;">Insufficient seats are available for the selected show. The case does not advance to Approval or Booking Execution.</p>
        <p style="color: var(--ink-dim); font-size: 0.88rem; margin: 14px 0 0;">No confirmation email is sent for an unfulfilled request.</p>
      </div>
      <div class="btn-row">
        <button type="button" class="btn btn-ghost" data-action="revise">Choose a different show</button>
      </div>
    `;

    el.querySelector('[data-action="revise"]').addEventListener('click', () => {
      state.terminal = null;
      state.stage = 1;
      render();
    });
    return el;
  }

  function renderTerminalRejected() {
    const el = document.createElement('div');
    el.innerHTML = `
      <div class="notice">
        <h2>Booking rejected</h2>
        <p style="margin: 0 0 4px;">The customer did not confirm this booking. The case does not proceed to Booking Execution.</p>
        <p style="color: var(--ink-dim); font-size: 0.88rem; margin: 14px 0 0;">No confirmation email is sent for a rejected booking.</p>
      </div>
      <div class="btn-row">
        <button type="button" class="btn btn-ghost" data-action="new">Start a new booking</button>
      </div>
    `;

    el.querySelector('[data-action="new"]').addEventListener('click', resetApp);
    return el;
  }

  /* -------------------------------------------------------------------------
     Reset & Boot
  ------------------------------------------------------------------------- */
  function resetApp() {
    window.clearTimeout(resolutionTimer);
    state = createInitialState();
    errors = {};
    render();
  }

  render();
})();
