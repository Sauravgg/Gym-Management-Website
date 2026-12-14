# Flex Fusion — Gym Management Website

A multi-page gym website built with HTML, CSS, and vanilla JavaScript.

## Main features

- Responsive gym landing page and course pages.
- Booking page at `FIT-CONNECT-main/Booking Slot/index.html`.
- Booking form with name, email, phone, date, session duration, and preferred session.
- Client-side validation, saved booking list, and cancellation.
- Duplicate date/session checks within the current browser.

## Run locally

1. Clone the repository.
2. Open `FIT-CONNECT-main/index.html` in a browser, or serve the repository with a local static server.
3. Select **Connect Us** to open the booking page.

## Booking storage limitation

The booking workflow currently uses browser `localStorage`. It is a front-end demonstration: bookings are visible only in the same browser profile and are not transmitted to gym staff or shared across devices. A production booking service requires a backend API, database, server-side availability checks, authentication, and transactional conflict prevention. Do not treat a local browser record as a confirmed real-world gym reservation.

## Live preview

[Fit Connect — Your Gymhub](https://fit-connect-your-gymhub.vercel.app/)
