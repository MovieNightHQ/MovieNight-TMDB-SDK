import { createTMDB } from "@movienighthq/tmdb";

const tmdb = createTMDB({
  accessToken: process.env.TMDB_ACCESS_TOKEN ?? "YOUR_TMDB_READ_ACCESS_TOKEN",
});

// 1. v4 user login (preferred)
export async function startV4Login(redirectTo: string) {
  const { request_token } = await tmdb.v4.auth.createRequestToken({
    redirect_to: redirectTo,
  });
  const approveUrl = `https://www.themoviedb.org/auth/access?request_token=${request_token}`;
  return { request_token, approveUrl };
}

export async function finishV4Login(approvedRequestToken: string) {
  const { access_token, account_id } = await tmdb.v4.auth.createAccessToken({
    request_token: approvedRequestToken,
  });

  // Optional: convert the v4 user token into a v3 session_id for v3 account endpoints
  const { session_id } = await tmdb.auth.createSessionFromV4Token({
    access_token,
  });

  return { access_token, account_id, session_id };
}

// 2. v3 user login
export async function startV3Login(redirectTo: string) {
  const { request_token } = await tmdb.auth.createRequestToken();
  const approveUrl = `https://www.themoviedb.org/authenticate/${request_token}?redirect_to=${encodeURIComponent(redirectTo)}`;
  return { request_token, approveUrl };
}

export async function finishV3Login(approvedRequestToken: string) {
  const { session_id } = await tmdb.auth.createSession({
    request_token: approvedRequestToken,
  });
  return session_id;
}

// 3. Guest session (for rating without an account)
export async function createGuestSession() {
  const { guest_session_id } = await tmdb.auth.createGuestSession();
  return guest_session_id;
}

// 4. Logout
export async function logoutAll(v4AccessToken: string, v3SessionId: string) {
  await tmdb.v4.auth.logout({ access_token: v4AccessToken });
  await tmdb.auth.deleteSession({ session_id: v3SessionId });
}
