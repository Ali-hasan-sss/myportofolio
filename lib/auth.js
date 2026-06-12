import jwt from "jsonwebtoken";

function parseCookies(req) {
  const cookieHeader = req.headers.cookie;
  if (!cookieHeader) return {};
  return Object.fromEntries(
    cookieHeader.split(";").map((c) => {
      const [key, ...val] = c.trim().split("=");
      return [key, decodeURIComponent(val.join("="))];
    })
  );
}

export function getTokenFromRequest(req) {
  const authHeader = req.headers.authorization;
  if (authHeader?.startsWith("Bearer ")) {
    return authHeader.slice(7);
  }
  const cookies = parseCookies(req);
  return cookies.authToken || null;
}

export function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret === "your-secret-key") {
    throw new Error("JWT_SECRET must be set to a strong secret");
  }
  return secret;
}

export function verifyAuthToken(token) {
  return jwt.verify(token, getJwtSecret());
}

export function requireAuth(req, res) {
  const token = getTokenFromRequest(req);
  if (!token) {
    res.status(401).json({
      success: false,
      message: "غير مصرح - يرجى تسجيل الدخول",
    });
    return null;
  }

  try {
    return verifyAuthToken(token);
  } catch (error) {
    const message =
      error.name === "TokenExpiredError"
        ? "انتهت صلاحية الجلسة - يرجى تسجيل الدخول مجدداً"
        : "توكن غير صالح";
    res.status(401).json({ success: false, message });
    return null;
  }
}

export function setAuthCookie(res, token) {
  const isProduction = process.env.NODE_ENV === "production";
  const secure = isProduction ? "; Secure" : "";
  res.setHeader(
    "Set-Cookie",
    `authToken=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=86400${secure}`
  );
}

export function clearAuthCookie(res) {
  const isProduction = process.env.NODE_ENV === "production";
  const secure = isProduction ? "; Secure" : "";
  res.setHeader(
    "Set-Cookie",
    `authToken=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure}`
  );
}
