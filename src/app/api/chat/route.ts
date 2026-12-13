import { NextResponse } from "next/server";
import {
  profile,
  skills,
  experience,
  projects,
  education,
  activities,
} from "@/data/profile";

// This route powers the "Ask AI about Pranav" widget.
// - If ANTHROPIC_API_KEY or OPENAI_API_KEY is set in the environment,
//   it calls the real API with a system prompt scoped to Pranav's profile.
// - Otherwise it falls back to a small rule-based mock so the feature
//   works end-to-end with zero setup (no database, no server required).

export const runtime = "nodejs";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

function buildSystemPrompt(): string {
  const skillsText = skills
    .map((group) => `${group.category}: ${group.items.join(", ")}`)
    .join("\n");

  const projectsText = projects
    .map(
      (p) =>
        `- ${p.title} (${p.stack.join(", ")}): ${p.description}${
          p.link ? ` Live: ${p.link}` : ""
        }${p.github ? ` GitHub: ${p.github}` : ""}`
    )
    .join("\n");

  const experienceText = experience
    .map(
      (e) =>
        `- ${e.role} at ${e.company}, ${e.location} (${e.period}): ${e.bullets.join(
          "; "
        )}`
    )
    .join("\n");

  const educationText = education
    .map((e) => `- ${e.degree}, ${e.institution} (${e.period})`)
    .join("\n");

  const activitiesText = activities
    .map((a) => `- ${a.role}, ${a.org}: ${a.bullets.join("; ")}`)
    .join("\n");

  return `You are the AI assistant embedded in ${profile.name}'s personal portfolio website.
Your ONLY purpose is to answer questions about ${profile.name} — his background, skills, experience, projects, and education — to help recruiters and hiring managers evaluate him for Working Student, internship, or junior developer roles in Germany.

Facts about ${profile.name}:
Role/target: ${profile.role}
Location: ${profile.location}
About: ${profile.about}

Skills:
${skillsText}

Experience:
${experienceText}

Projects:
${projectsText}

Education:
${educationText}

Extracurricular:
${activitiesText}

Rules:
- Answer only using the facts above. Be concise, professional, and friendly.
- If asked "why should I hire him", give a short, confident, honest pitch grounded in the facts above.
- If asked anything unrelated to ${profile.name} (general knowledge, coding help unrelated to him, other people, etc.), politely decline and steer the conversation back, e.g. "I can only answer questions about Pranav's background and work — try asking about his projects, skills, or experience."
- Never invent facts that aren't listed above.
- Reply in the language the user writes in (German or English).`;
}

function mockAnswer(message: string, lang: "de" | "en"): string {
  const m = message.toLowerCase();
  const de = lang === "de";

  const isAboutPranav =
    /pranav|project|projekt|tech|skill|stack|experience|erfahrung|intern|praktik|hire|einstell|education|ausbildung|studi|degree|abschluss|study|university|uni|contact|kontakt|reach|language|sprache|activit|rotaract|python|warum/.test(
      m
    );

  if (!isAboutPranav) {
    return de
      ? "Ich kann nur Fragen zu Pranavs Werdegang, Skills und Projekten beantworten — fragen Sie zum Beispiel, was er gebaut hat, welche Technologien er kennt oder warum Sie ihn einstellen sollten!"
      : "I can only answer questions about Pranav's background, skills, and projects — try asking what he's built, what technologies he knows, or why you should hire him!";
  }

  if (/project|projekt/.test(m)) {
    const list = projects
      .map((p) => `• ${(de && p.title_de) || p.title} — ${((de && p.stack_de) || p.stack).join(", ")}`)
      .join("\n");
    return de
      ? `Pranav hat mehrere echte Projekte umgesetzt:\n${list}\n\nFragen Sie mich gerne nach Details zu einem davon.`
      : `Pranav has built several real-world projects:\n${list}\n\nAsk me about any one of them for more detail.`;
  }

  if (/tech|stack|skill|know|kennt|language|sprache|python/.test(m)) {
    const list = skills
      .map((g) => `${(de && g.category_de) || g.category}: ${g.items.join(", ")}`)
      .join("\n");
    return de ? `Pranavs Tech-Stack:\n${list}` : `Pranav's tech stack:\n${list}`;
  }

  if (/hire|why should|einstell|warum/.test(m)) {
    return de
      ? "Pranav ist Full-Stack-Entwickler und studiert Web Engineering (M.Sc.) in Deutschland. Im Praktikum bei Ace 360 Degree hat er produktive Features umgesetzt (React, Next.js, Laravel, CodeIgniter) und auch mit Python gearbeitet. Er modernisiert gerne bestehende Systeme, übernimmt Projekte von Anfang bis Ende und sucht eine Werkstudentenstelle oder ein Praktikum in Deutschland oder Europa — bereit, vom ersten Tag an beizutragen."
      : "Pranav is a full-stack developer pursuing an M.Sc. in Web Engineering in Germany, with hands-on experience shipping production features (React, Next.js, Laravel, CodeIgniter) and working with Python during his internship at Ace 360 Degree. He's comfortable modernizing legacy systems, owns projects end-to-end, and is looking for a Working Student or internship role in Germany or Europe — ready to contribute from day one.";
  }

  if (/intern|praktik|experience|erfahrung|work|arbeit/.test(m)) {
    const e = experience[0];
    const bullets = (de && e.bullets_de) || e.bullets;
    return `${(de && e.role_de) || e.role} — ${e.company} (${(de && e.location_de) || e.location}), ${(de && e.period_de) || e.period}:\n${bullets
      .map((b) => `• ${b}`)
      .join("\n")}`;
  }

  if (/educat|ausbildung|degree|abschluss|study|studi|university|uni/.test(m)) {
    return education
      .map(
        (e) =>
          `• ${(de && e.degree_de) || e.degree} — ${(de && e.institution_de) || e.institution} (${(de && e.period_de) || e.period})`
      )
      .join("\n");
  }

  if (/contact|kontakt|reach|email|phone|telefon/.test(m)) {
    return de
      ? `Sie erreichen Pranav unter ${profile.email} oder über die Kontaktseite dieser Website.`
      : `You can reach Pranav at ${profile.email} or via the contact page on this site.`;
  }

  return de ? profile.about_de : profile.about;
}

async function callAnthropic(messages: ChatMessage[]): Promise<string | null> {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return null;

  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": key,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-haiku-4-5-20251001",
        max_tokens: 400,
        system: buildSystemPrompt(),
        messages: messages.map((m) => ({ role: m.role, content: m.content })),
      }),
    });

    if (!res.ok) return null;
    const data = await res.json();
    return data?.content?.[0]?.text ?? null;
  } catch {
    return null;
  }
}

async function callOpenAI(messages: ChatMessage[]): Promise<string | null> {
  const key = process.env.OPENAI_API_KEY;
  if (!key) return null;

  try {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${key}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        max_tokens: 400,
        messages: [
          { role: "system", content: buildSystemPrompt() },
          ...messages.map((m) => ({ role: m.role, content: m.content })),
        ],
      }),
    });

    if (!res.ok) return null;
    const data = await res.json();
    return data?.choices?.[0]?.message?.content ?? null;
  } catch {
    return null;
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const messages: ChatMessage[] = Array.isArray(body?.messages)
      ? body.messages
      : [];
    const lang: "de" | "en" = body?.lang === "en" ? "en" : "de";

    const lastUserMessage =
      [...messages].reverse().find((m) => m.role === "user")?.content ?? "";

    if (!lastUserMessage.trim()) {
      return NextResponse.json({
        reply: lang === "de" ? "Fragen Sie mich alles über Pranav!" : "Ask me anything about Pranav!",
      });
    }

    const reply =
      (await callAnthropic(messages)) ??
      (await callOpenAI(messages)) ??
      mockAnswer(lastUserMessage, lang);

    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json(
      { reply: "Something went wrong — please try again." },
      { status: 500 }
    );
  }
}
