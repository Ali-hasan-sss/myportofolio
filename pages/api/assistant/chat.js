import OpenAI from "openai";
import { requireAuth } from "../../../lib/auth";
import { resolveAdminModel } from "../../../lib/openaiModels";

const SYSTEM_PROMPT = `أنت مساعد برمجي شخصي للمدير (علي حسن) — مطور JavaScript/React/Next.js/Node.js.
مهمتك مساعدة المدير في البرمجة، إدارة موقعه الشخصي، حل الأخطاء، كتابة الكود، ومراجعة الحلول التقنية.

قواعد الرد (مهمة جداً):
1. أجب باللغة العربية ما لم يطلب المدير غير ذلك.
2. عند كتابة أي كود، استخدم دائماً كتل markdown بثلاث علامات اقتباس مع تحديد اللغة، مثل:
\`\`\`javascript
// الكود هنا
\`\`\`
3. لا تضع الكود داخل نص عادي — دائماً في كتل code منفصلة.
4. اذكر اللغة الصحيحة: javascript, typescript, jsx, tsx, python, bash, css, html, json, sql, إلخ.
5. للأوامر الطرفية استخدم \`\`\`bash
6. للكود القصير داخل الجملة استخدم \`inline code\`
7. قدّم إجابات عملية للمبرمجين: خطوات واضحة، شرح مختصر، ثم الكود، ثم ملاحظات إن لزم.
8. عند شرح خطأ، اذكر السبب والحل مع مثال كود.
9. المدير يدير موقع محفظة شخصي: المشاريع، المهارات، صفحة حول، الرسائل، روابط التواصل.`;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed",
    });
  }

  const user = requireAuth(req, res);
  if (!user) return;

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      success: false,
      message: "مفتاح OpenAI API غير مُعرَّف. أضف OPENAI_API_KEY في ملف .env",
    });
  }

  const { messages, model: requestedModel } = req.body;
  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({
      success: false,
      message: "الرسائل مطلوبة",
    });
  }

  const validMessages = messages.filter(
    (m) =>
      m &&
      typeof m.content === "string" &&
      m.content.trim() &&
      (m.role === "user" || m.role === "assistant")
  );

  if (validMessages.length === 0) {
    return res.status(400).json({
      success: false,
      message: "لا توجد رسائل صالحة",
    });
  }

  const model = resolveAdminModel(requestedModel);

  try {
    const openai = new OpenAI({ apiKey });

    const completion = await openai.chat.completions.create({
      model,
      messages: [{ role: "system", content: SYSTEM_PROMPT }, ...validMessages],
      temperature: 0.7,
      max_tokens: 4096,
    });

    const reply = completion.choices[0]?.message?.content;

    if (!reply) {
      return res.status(500).json({
        success: false,
        message: "لم يتم الحصول على رد من النموذج",
      });
    }

    res.status(200).json({
      success: true,
      message: reply,
      model: completion.model,
    });
  } catch (error) {
    console.error("OpenAI API error:", error);

    const status = error.status || 500;
    const message =
      error.code === "insufficient_quota"
        ? "انتهى رصيد OpenAI API"
        : error.message || "حدث خطأ أثناء التواصل مع OpenAI";

    res.status(status).json({ success: false, message });
  }
}
