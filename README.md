# FlatMate NG — Frontend Prototype

A lightweight, responsive HTML/CSS/JavaScript frontend prototype for the FlatMate NG shared-accommodation and roommate discovery project.

## Run locally

1. Extract the ZIP.
2. Open the `FlatMate-NG-Frontend` folder in VS Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension.
4. No npm install or build command is required.

## Implemented prototype journeys

- Welcome, signup, login, email verification, forgot password and reset password screens.
- Account type selection: Room Seeker or Room Haver.
- Room Seeker profile questionnaire with location, budget, room preference, move-in date, religion and lifestyle fields.
- Room discovery, listing details and express-interest interaction.
- Room Haver accommodation listing creation and listing management.
- Demonstration potential matches and compatibility details.
- Interests, profile editing, notifications, settings, safety tips, reporting and blocked-account screen.
- Responsive desktop and mobile navigation.
- Local demo data persistence through browser `localStorage`.

## Important integration and production notes

This package is a frontend prototype. It does **not** claim that real authentication, OTP delivery, password reset, identity verification, media upload, matching, moderation, or PostgreSQL persistence is connected.

The backend team supplied:
- Backend repository: https://github.com/okoriepeter62/flatmate-ng-backend
- Backend host: https://flatmate-ng-backend.onrender.com
- JWT authentication and PostgreSQL on Render.

Before connecting production services, obtain and verify the backend API documentation, including:
- Correct API base path and health-check endpoint.
- Registration and login request/response schemas.
- OTP request and verification endpoints.
- Password-reset endpoints.
- Profile and preferences endpoints.
- Listing create/read/update/delete endpoints.
- Matching and interests endpoints.
- Notifications, reports and block endpoints.
- JWT header format, token expiry and refresh behaviour.
- CORS configuration and media upload method.

Do not place database credentials, JWT secrets, or other private credentials in frontend JavaScript. Frontend environment values are public once deployed. Use a secure backend for secret operations.

## Demo data

Listings, interests, profile edits and notifications are stored locally in the current browser using `localStorage`. They are not shared across devices or users and are not written to PostgreSQL.

Use the browser developer tools to clear the `flatmate_ng_demo_v1` localStorage key to reset demo data.

## Deployment

This is a static site:
1. Push the contents of this folder to the frontend GitHub repository.
2. Import that repository into Vercel.
3. Framework preset: **Other**.
4. Build command: leave blank.
5. Output directory: `.` (the project root).
6. Deploy.

Test the deployed URL on both desktop and mobile.

## Project structure

- `index.html` — application entry point.
- `styles.css` — responsive design system and page styling.
- `app.js` — navigation, page rendering, form interactions and local demo storage.

## Phase 1 update – real backend connected (auth only)

`api.js` holds every backend call. Connected so far: register, email OTP verify + resend, login, logout, token refresh, account type, forgot/reset password.
Everything else (listings, matches, interests, notifications, reports, blocks, profile) is still demo data until later phases.
If the backend rejects a request, the red message on the form shows its exact error. Fix field names in the `Body` section of `api.js`.
