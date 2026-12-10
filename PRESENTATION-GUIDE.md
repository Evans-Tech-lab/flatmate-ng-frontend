# FlatMate NG — Presentation Demo Guide

## What this package demonstrates

FlatMate NG is a responsive frontend prototype for discovering shared accommodation and compatible housemates in Nigeria. It demonstrates two primary user journeys:

1. **Room Seeker:** create an account, verify the demo email step, choose Room Seeker, complete the preference/lifestyle questions, browse rooms, inspect a listing, express interest, and review the profile, matches, interests and notifications.
2. **Room Haver:** create an account, verify the demo email step, choose Room Haver, create and publish an accommodation listing, manage listings, and view the potential-matches and interests areas.

The navigation is role-aware: seekers see room discovery, while havers see listing management.

## How to run the demo

1. Extract the ZIP file.
2. Open the `FlatMate-NG-Frontend` folder in VS Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension.
4. Start with **Get started** and use any demo name, email and phone number.
5. Complete the displayed steps. No real email is sent and no real password account is created.

## Suggested presentation sequence

### Room Seeker (main walkthrough)
1. Welcome page — explain the problem FlatMate NG addresses.
2. Sign-up and email verification screens.
3. Choose **I'm looking for a room**.
4. Complete the seeker onboarding questions: location, budget, room type, move-in date and lifestyle.
5. Show the seeker dashboard.
6. Open **Find a room**, search/filter listings and open a room.
7. Express interest and show the Interests/Notifications pages.
8. Show the profile and safety guidance.

### Room Haver (second walkthrough)
1. Log out and sign up again with a different demo email.
2. Choose **I have a room available**.
3. Create a listing with title, location, rent, room/bathroom type, availability, expenses and house rules.
4. Publish it and show **My listings**.
5. Show the dashboard, potential matches and interests areas.

## Important scope statement — be transparent during the presentation

This is a **frontend demonstration prototype**. The interactions and sample records are stored in the current browser using `localStorage`. They are not shared between users or devices.

The following production integrations are not verified or connected in this package:
- Real account registration/login and JWT authentication
- Real email OTP delivery and verification
- Real password reset
- PostgreSQL persistence
- Live matching and mutual-match logic
- Real-time notifications
- Identity verification
- Actual photo/media upload
- Server-side reporting, blocking and moderation

Do not describe demo OTP, demo matches or local listing storage as live backend functionality. These screens demonstrate the intended user experience. Production integration requires confirmed backend API documentation, working endpoints, CORS configuration and a configured email/media provider.

## Files

- `index.html` — application entry point
- `styles.css` — responsive styles
- `app.js` — screens, navigation and local demo interactions
- `README.md` — setup and integration notes
- `PRESENTATION-GUIDE.md` — walkthrough and scope notes
