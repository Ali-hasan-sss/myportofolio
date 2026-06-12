import { getSiteContext } from "../../../lib/siteContext";

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");

  if (req.method !== "GET") {
    return res.status(405).json({ success: false, message: "Method not allowed" });
  }

  try {
    const context = await getSiteContext();
    res.status(200).json({ success: true, ...context });
  } catch (error) {
    console.error("Visitor context error:", error);
    res.status(500).json({ success: false, message: "فشل تحميل البيانات" });
  }
}
