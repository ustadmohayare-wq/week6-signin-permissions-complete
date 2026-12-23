# PLP Week 6 — Sign-In and Permissions

NestJS + TypeScript + MongoDB/Mongoose implementation based on the supplied Week 6 Core Data Layer project.

## Implemented

- `User.passwordHash` and `User.refreshTokenHash` are excluded from normal Mongoose queries (`select: false`).
- `POST /api/auth/register` and `POST /api/auth/login` hash passwords with bcrypt and issue a 15-minute access token plus a 7-day refresh token.
- Refresh tokens are stored as hashes in MongoDB, sent only in an `httpOnly` cookie, and rotated by `POST /api/auth/refresh`.
- `POST /api/auth/logout` clears the stored refresh-token hash and cookie.
- `JwtStrategy`, global `JwtAuthGuard`, `@Public()` and `@CurrentUser()` are implemented.
- Community creation automatically makes its creator an admin member.
- Joining a community uses the authenticated user's ID; the request body cannot select another user or self-assign an admin role.
- `CommunityRolesGuard` and `@CommunityRoles('admin')` protect `PATCH /api/communities/:id`.
- User listing and lookup omit credential hashes.

## Requirements

Install Node.js LTS and npm. Use MongoDB Atlas or a local MongoDB instance.

## Setup

```bash
npm install
```

Copy `.env.example` to `.env` and set values:

```env
MONGODB_URI=your_mongodb_connection_string
PORT=3000
JWT_ACCESS_SECRET=use_a_unique_random_secret_at_least_32_characters
JWT_REFRESH_SECRET=use_a_different_unique_random_secret_at_least_32_characters
NODE_ENV=development
CLIENT_ORIGIN=http://localhost:5173
```

Use different strong random secrets for access and refresh tokens. Keep `.env` private; it is ignored by Git.

Run the API:

```bash
npm run start:dev
```

API base URL: `http://localhost:3000/api`

## Authentication endpoints

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/auth/register` | Public | Create account and sign in |
| POST | `/auth/login` | Public | Sign in |
| POST | `/auth/refresh` | Public, refresh cookie required | Rotate refresh token and issue new access token |
| POST | `/auth/logout` | Access token required | Revoke refresh token and clear cookie |

Register body:

```json
{
  "email": "amina@example.com",
  "password": "StrongPassword123",
  "displayName": "Amina W.",
  "profile": { "bio": "Community volunteer", "location": "Nairobi" }
}
```

Login body:

```json
{ "email": "amina@example.com", "password": "StrongPassword123" }
```

The register/login response contains `accessToken`. Send it on protected requests as:

```http
Authorization: Bearer YOUR_ACCESS_TOKEN
```

The refresh token is not returned in JSON; it is set as an `httpOnly` cookie. Use an API client that retains cookies when testing refresh.

## Main API endpoints

| Method | Endpoint | Access |
|---|---|---|
| POST | `/communities` | Signed in; creator becomes community admin |
| GET | `/communities` | Signed in |
| GET | `/communities/:id` | Signed in |
| GET | `/communities/:id/members` | Signed in |
| PATCH | `/communities/:id` | Community admin only |
| DELETE | `/communities/:id` | Signed in (existing endpoint retained) |
| POST | `/memberships/join` | Signed in; joins as member |
| GET | `/users` | Signed in |
| GET | `/users/:id` | Signed in |

Join body (no `userId` or `role` is accepted):

```json
{ "communityId": "PASTE_COMMUNITY_ID" }
```

A user who creates a community is automatically recorded as that community's `admin`. Other users joining are `member` by default. The role is never accepted from the join request body.

## Test sequence

1. Register User A. Save the returned access token and community creator account.
2. Create a community using User A's access token. Save the community `_id`.
3. Use User A's token to PATCH the community. It should succeed because User A is its admin.
4. Register User B and use User B's token to join the community with `{ "communityId": "..." }`.
5. Try PATCH as User B. It should return `403 Forbidden`.
6. Call `/auth/refresh` while retaining the refresh cookie. A new access token and rotated cookie should be returned.
7. Call `/auth/logout` with a valid access token. The refresh cookie is cleared and its stored hash is revoked.
8. Try a protected endpoint without an access token. It should return `401 Unauthorized`.

## Notes

- The access token is sent in the JSON response; the refresh token is stored in an `httpOnly` cookie.
- For browser clients, send requests with credentials enabled so the cookie is retained. Configure `CLIENT_ORIGIN` to the exact frontend origin in production.
- Cookie `secure` is enabled when `NODE_ENV=production`; deploy behind HTTPS.
- This project was generated from the supplied starter archive. Run `npm install` and `npm run build` locally to verify against your installed Node/npm environment before submission.
