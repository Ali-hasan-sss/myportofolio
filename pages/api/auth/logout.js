import { clearAuthCookie } from "../../../lib/auth";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed",
    });
  }

  clearAuthCookie(res);
  res.status(200).json({ success: true, message: "تم تسجيل الخروج بنجاح" });
}
