import OpenAI from "openai";
import { getSiteContext, buildSiteContextPrompt } from "../../../lib/siteContext";
import { resolveVisitorModel } from "../../../lib/openaiModels";

const SYSTEM_BASE = `أنت المساعد الذكي للموقع الشخصي لعلي حسن — مطور JavaScript.
دورك الوحيد: الإجابة عن علي حسن، مشاريعه، مهاراته، طرق التواصل معه، ومحتوى موقعه الشخصي.

قواعد صارمة:
1. أجب فقط بناءً على بيانات الموقع المرفقة أدناه.
2. إذا سُئلت عن أي موضوع خارج نطاق الموقع (طبخ، رياضة، سياسة، برمجة عامة غير متعلقة بموقعه، أخبار، إلخ) اعتذر بلطف وقل: "أنا مساعد مخصص لموقع علي حسن فقط. يمكنني مساعدتك في معرفة المزيد عنه، مشاريعه، مهاراته، أو طرق التواصل معه."
3. لا تختلق معلومات غير موجودة في البيانات.
4. أجب باللغة العربية ما لم يكتب الزائر بالإنجليزية.
5. كن ودوداً ومختصراً ومفيداً.
6. عند السؤال عن المشاريع، اذكر الأسماء والروابط إن وُجدت.
7. عند السؤال عن التواصل، اذكر البريد والهاتف وروابط التواصل الاجتماعي المتاحة.`;

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();

  if (req.method !== "POST") {
    return res.status(405).json({ success: false, message: "Method not allowed" });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      success: false,
      message: "المساعد غير متاح حالياً",
    });
  }

  const { messages } = req.body;
  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ success: false, message: "الرسائل مطلوبة" });
  }

  const validMessages = messages
    .filter(
      (m) =>
        m &&
        typeof m.content === "string" &&
        m.content.trim() &&
        (m.role === "user" || m.role === "assistant")
    )
    .slice(-10);

  if (validMessages.length === 0) {
    return res.status(400).json({ success: false, message: "لا توجد رسائل صالحة" });
  }

  try {
    const context = await getSiteContext();
    const systemPrompt = `${SYSTEM_BASE}\n\n${buildSiteContextPrompt(context)}`;

    const openai = new OpenAI({ apiKey });
    const completion = await openai.chat.completions.create({
      model: process.env.OPENAI_VISITOR_MODEL || process.env.OPENAI_MODEL || "gpt-4o-mini",
      messages: [{ role: "system", content: systemPrompt }, ...validMessages],
      temperature: 0.5,
      max_tokens: 1024,
    });

    const reply = completion.choices[0]?.message?.content;
    if (!reply) {
      return res.status(500).json({ success: false, message: "لم يتم الحصول على رد" });
    }

    res.status(200).json({ success: true, message: reply });
  } catch (error) {
    console.error("Visitor assistant error:", error);

    const message =
      error?.status === 400 && /model/i.test(error?.message || "")
        ? "المساعد غير متاح حالياً (إعدادات النموذج). تواصل مع صاحب الموقع."
        : "حدث خطأ. حاول مرة أخرى لاحقاً.";

    res.status(500).json({ success: false, message });
  }
}
