# The Lab Barber Shop

Responsive, photo-led website for The Lab Barber Shop. It showcases haircut services for adults and kids, a style lookbook, shop information, and an appointment request form.

## Suggested repository details

- **Repository name:** `the-lab-barber-shop`
- **Description:** Responsive barber shop website featuring adult and kids' services, a style lookbook, shop details, and an appointment request form.

## Features

- Responsive layout for desktop and mobile
- 12 adult services and 5 kids' services
- Style lookbook and barber profile
- Shop hours, address, and tap-to-call phone links
- Appointment request form with basic required-field validation

## Run locally

No build step or package installation is required. Open `index.html` in a browser, or start a local server from the project folder:

```powershell
py -m http.server 8000
```

Then visit <http://localhost:8000>.

## Deploy

This is a static site. You can publish the project folder with a static hosting provider such as Netlify, or configure GitHub Pages to serve the repository.

## Before launch

- The appointment form currently displays a confirmation in the browser only. It does not send, store, or confirm bookings. Connect it to a booking service or backend before relying on it for appointments.
- Confirm that the displayed hours and business details are correct.
- Photos and fonts load from Unsplash and Google Fonts, so those resources require an internet connection.
