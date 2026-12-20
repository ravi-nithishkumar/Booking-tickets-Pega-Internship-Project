# CineWave Entertainment — Movie Ticket Booking

A standalone, responsive web application modeling an end-to-end **Movie Ticket Request** case workflow—from request capture and seat availability checks through customer confirmation, queue routing, ticket generation, and email preview.

## Workflow Stages

1. **Initial Stage — Capture Ticket Request**
   - Collects customer name, email, movie, show, and ticket count (`1–10`) with inline validation.
2. **Availability — Check Show Availability & Select Seats**
   - Evaluates requested tickets against available seats (*Check Seat Availability* rule).
   - Interactive theater seat map with accessible labels and live selection count.
3. **Approval — Customer Confirmation**
   - Summarizes booking details and total cost.
   - Allows the customer to **Confirm** or **Reject** the booking.
4. **Booking Execution — Process Booking & Ticket Generation**
   - Routes confirmed bookings by show type (`Regular`, `Premium`, `IMAX`) to the appropriate queue.
   - Generates a printable ticket stub and confirmation email preview with SLA tracking.

## Project Structure

```text
├── index.html   # Semantic HTML entry point
├── styles.css   # Design tokens, layout, components, responsive & print styles
├── app.js       # Self-contained state management, validation, and rendering logic
├── .gitignore   # Excludes local OS/editor artifacts and unrelated files
└── README.md    # Project overview and usage guide
```

## Running Locally

Open `index.html` directly in any modern web browser—no build step or dependencies required.

## Repository

Hosted at [Booking-tickets-Pega-Internship-Project](https://github.com/ravi-nithishkumar/Booking-tickets-Pega-Internship-Project).
