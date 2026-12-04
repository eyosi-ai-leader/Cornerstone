import nodemailer from "nodemailer";

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export async function sendMail({ name, email, phone, interest, message, source }) {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  const to = process.env.CONTACT_TO_EMAIL || user;
  if (!user || !pass) throw new Error("Gmail settings are missing in .env.local");

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass },
  });

  const row = (k, v) =>
    `<tr><td style="padding:6px 14px 6px 0;color:#666"><b>${k}</b></td><td style="padding:6px 0">${esc(v) || "-"}</td></tr>`;

  await transporter.sendMail({
    from: `"Cornerstone Website" <${user}>`, // Gmail always sends from your own address
    to,
    replyTo: `"${name.replace(/"/g, "")}" <${email}>`, // pressing Reply answers the visitor
    subject: `[${source}] New message from ${name}`,
    html: `
      <h2 style="margin:0 0 12px">New message: ${esc(source)}</h2>
      <table>${row("Name", name)}${row("Email", email)}${row("Phone", phone)}${row("Interested in", interest)}</table>
      <p style="margin:16px 0 4px;color:#666"><b>Message</b></p>
      <p style="white-space:pre-wrap;margin:0">${esc(message)}</p>`,
  });
}