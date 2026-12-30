# BusinessPilot Password Recovery (Next.js)

This project contains the Forgot Password and Reset Password pages and their
server-side API proxy routes.

## Backend API contract

### Forgot password
- Method: POST
- Backend path: `/auth/forgot-password`
- JSON body:
  `{ "email": "user@example.com" }`

The Next.js form sends the email to `/api/auth/forgot-password`. The Next.js
server forwards that JSON to the backend endpoint.

### Reset password
- Method: POST
- Backend path: `/auth/reset-password`
- JSON body:
  `{ "token": "<token-from-email-link>", "new_password": "<new-password>" }`

The reset page reads `token` from the URL query string:
`/reset-password?token=<reset-token>`

The Next.js form sends the exact payload to `/api/auth/reset-password`.
A successful backend response such as
`{"status":"password_reset","message":"Password changed. Sign in with your new password."}`
is displayed to the user.

## Local configuration

Create `.env.local` in the project root (same folder as `package.json`):

```env
BUSINESSPILOT_API_BASE_URL=https://YOUR-ACTUAL-BACKEND-BASE-URL
```

Use the real BASE_URL from the backend team. Do not append either auth endpoint
to this value. Restart the Next.js development server after changing it.

## Important: reset email URL

The backend generates and sends the reset email. Ask the backend team to set
the frontend/reset URL to your deployed Next.js domain, with the token appended
as a query parameter, for example:

`https://YOUR-VERCEL-DOMAIN/reset-password?token=<reset-token>`

For local testing, the equivalent URL is:

`http://localhost:3000/reset-password?token=<reset-token>`

The exact backend environment-variable name for this frontend URL was not
provided, so this ZIP does not invent one. Configure it in the backend's
existing email/reset-link setting.

## Run locally

```powershell
npm.cmd run dev
```

Open `http://localhost:3000/forgot-password`.

The browser calls the local Next.js API routes; the backend URL stays on the
server and is not exposed as a client-side environment variable.
