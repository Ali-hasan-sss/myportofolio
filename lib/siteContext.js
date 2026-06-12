import mongoose from "mongoose";

const AboutSchema = new mongoose.Schema({
  image: String,
  name: String,
  education: String,
  profession: String,
  phoneNo: String,
  email: String,
  adress: String,
  date_of_birth: String,
  description: String,
  cvPath: String,
});

const ProjectSchema = new mongoose.Schema({
  name: String,
  imagePath: String,
  projectUrl: String,
  codeUrl: String,
  link: String,
});

const SkillSchema = new mongoose.Schema({
  name: String,
  imageUrl: String,
  proficiency: Number,
});

const ContactSchema = new mongoose.Schema({
  socialLinks: [
    {
      iconUrl: String,
      url: String,
    },
  ],
});

const About = mongoose.models.About || mongoose.model("About", AboutSchema);
const Project =
  mongoose.models.Project || mongoose.model("Project", ProjectSchema);
const Skill = mongoose.models.Skill || mongoose.model("Skill", SkillSchema);
const Contact =
  mongoose.models.Contact || mongoose.model("Contact", ContactSchema);

async function ensureDb() {
  if (mongoose.connection.readyState !== 1) {
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    });
  }
}

export async function getSiteContext() {
  await ensureDb();

  const [about, projects, skills, contactDoc] = await Promise.all([
    About.findOne().lean(),
    Project.find().lean(),
    Skill.find().lean(),
    Contact.findOne().lean(),
  ]);

  const socialLinks = contactDoc?.socialLinks || [];

  return {
    about: about || {},
    projects: projects || [],
    skills: skills || [],
    socialLinks,
  };
}

export function buildSiteContextPrompt(context) {
  const { about, projects, skills, socialLinks } = context;

  const aboutText = about?.name
    ? `
الاسم: ${about.name}
المهنة: ${about.profession || "غير محدد"}
التعليم: ${about.education || "غير محدد"}
البريد: ${about.email || "غير متاح"}
الهاتف: ${about.phoneNo || "غير متاح"}
العنوان: ${about.adress || "غير متاح"}
نبذة: ${about.description || "غير متاح"}`
    : "لا توجد معلومات شخصية مسجلة.";

  const projectsText =
    projects.length > 0
      ? projects
          .map(
            (p, i) =>
              `${i + 1}. ${p.name}${p.projectUrl ? ` — رابط المشروع: ${p.projectUrl}` : ""}${p.codeUrl ? ` — الكود: ${p.codeUrl}` : ""}`
          )
          .join("\n")
      : "لا توجد مشاريع مسجلة.";

  const skillsText =
    skills.length > 0
      ? skills.map((s) => `- ${s.name} (${s.proficiency || 0}%)`).join("\n")
      : "لا توجد مهارات مسجلة.";

  const socialText =
    socialLinks.length > 0
      ? socialLinks.map((s) => `- ${s.url}`).join("\n")
      : "لا توجد روابط تواصل مسجلة.";

  return `بيانات الموقع الرسمية (استخدمها فقط كمصدر للإجابة):

═══ معلومات علي حسن ═══
${aboutText}

═══ المشاريع ═══
${projectsText}

═══ المهارات ═══
${skillsText}

═══ طرق التواصل ═══
${socialText}`;
}
