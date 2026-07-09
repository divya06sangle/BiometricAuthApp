const BASE_URL = "http://YOUR_BACKEND_URL/api";

const ENDPOINTS = {
  LOGIN: "/auth/login",
  REGISTER: "/auth/register",
  FACE_LIVENESS: "/face/liveness",
  FACE_VERIFY: "/face/verify",
  FACE_REGISTER: "/face/register",
  TOTP_SETUP: "/totp/setup",
  TOTP_VERIFY: "/totp/verify",
  EMAIL_VERIFY: "/email/verify",
  PROFILE_SETUP: "/profile/setup",
  DASHBOARD: "/dashboard",
};

export { BASE_URL, ENDPOINTS };

