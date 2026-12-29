import nodemailer from "nodemailer";
import { isRobot, looksLikeSpam } from "@/lib/spam";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const NAME_REGEX = /^\p{L}[\p{L}' -]*$/u;
const NAME_BLOCKED_REGEX = /https?|www|bitly|tinyurl|\/|\./i;
const LINK_REGEX =
  /https?:\/\/|www\.|bit\.ly|tinyurl|\b[a-z0-9-]+\.(com|net|org|io|co|xyz|info|biz|me|ly|app|dev|link|site|online|top|click|ru|cn|ng)\b/i;

const escapeHtml = (str) =>
  str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ message: "Method not allowed" });
  }

  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
    console.error("Gmail SMTP configuration missing: GMAIL_USER or GMAIL_APP_PASSWORD is not set.");
    return res.status(500).json({ message: "Email service is not configured." });
  }

  const name = String(req.body?.name || "").trim();
  const email = String(req.body?.email || "").trim();
  const message = String(req.body?.message || "").trim();

  if (!name || !email || !message) {
    return res.status(400).json({ message: "Name, email and message are required." });
  }

  if (!EMAIL_REGEX.test(email)) {
    return res.status(400).json({ message: "Please provide a valid email address." });
  }

  if (name.length > 100 || email.length > 200 || message.length > 5000) {
    return res.status(400).json({ message: "Your message is too long." });
  }

  if (!NAME_REGEX.test(name)) {
    return res
      .status(400)
      .json({ message: "Name can only contain letters, spaces, apostrophes and hyphens." });
  }

  if (NAME_BLOCKED_REGEX.test(name)) {
    return res.status(400).json({ message: "Name cannot contain links." });
  }

  if (LINK_REGEX.test(message)) {
    return res.status(400).json({ message: "Links are not allowed in the message." });
  }

  const trap = String(req.body?.leave_empty || "");
  if (isRobot({ trap, seconds: req.body?.seconds }) || looksLikeSpam({ name, email, message })) {
    return res.status(400).json({
      message: "This message looks automated, so it was not sent. Please check your details, or contact us by email or WhatsApp.",
    });
  }

  try {
    await transporter.sendMail({
      from: `"Opulence Developer Website" <${process.env.GMAIL_USER}>`,
      to: process.env.CONTACT_RECEIVER_EMAIL || process.env.GMAIL_USER,
      replyTo: `"${name.replace(/"/g, "")}" <${email}>`,
      subject: `New message from ${name} via your website`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      html: `
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Message:</strong></p>
        <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
      `,
    });

    return res.status(200).json({ message: "Message sent successfully." });
  } catch (error) {
    console.error("Failed to send email:", error);
    return res.status(500).json({ message: "Failed to send message. Please try again later." });
  }
}
