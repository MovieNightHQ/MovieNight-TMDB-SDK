# 06. Authentication

## Credentials
| Name | What it is | Where it may live |
|---|---|---|
| Read Access Token | Identifies the app (`Bearer` token) | Server only |
| `session_id` | v3 user session | User's secure storage / HttpOnly cookie |
| User access token | v4 user token (`Bearer`) | User's secure storage / HttpOnly cookie |
| `guest_session_id` | Temporary guest session (can rate) | Client |

The app Read Access Token is sent as `Authorization: Bearer <token>` and works for both v3 and v4.

## v4 user login (preferred)
1. `tmdb.v4.auth.createRequestToken({ redirect_to })` — token expires after 15 minutes if unused.
2. Redirect the user to `https://www.themoviedb.org/auth/access?request_token=<token>`.
3. TMDB redirects to `redirect_to` (deep links are supported on mobile).
4. `tmdb.v4.auth.createAccessToken({ request_token })` — returns `{ access_token, account_id }` (`account_id` is the `account_object_id` string).
5. Optional for v3 account endpoints: `tmdb.auth.createSessionFromV4Token({ access_token })` returns a `session_id`.

## v3 user login
1. `tmdb.auth.createRequestToken()`
2. Redirect the user to `https://www.themoviedb.org/authenticate/<token>?redirect_to=<url>`.
3. `tmdb.auth.createSession({ request_token })`

Use the redirect flows above rather than building a username/password form around `auth.validateWithLogin`.

## Passing user credentials
- **v3**: pass `session_id` or `guest_session_id` in the method parameters object.
- **v4**: pass `{ accessToken: userToken }` in `RequestOptions`.

The SDK does not store credentials. Token and session storage is handled by the host application.
