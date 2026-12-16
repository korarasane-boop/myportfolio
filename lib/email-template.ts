// E-mail reçu quand un visiteur écrit via le formulaire de contact (HTML en tableaux + styles en ligne,
// pour un rendu correct dans Gmail, Outlook et Apple Mail), avec sa version texte.

export type ContactEmail = { name: string; email: string; subject: string; message: string; locale?: string; date?: Date };

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const FONT = "Inter, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
const SERIF = "'Instrument Serif', Georgia, 'Times New Roman', serif";

const fmtDate = (d: Date) =>
  d.toLocaleString("en-GB", { timeZone: "Africa/Porto-Novo", day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" }) + " (Cotonou)";

export function contactEmail({ name, email, subject, message, locale, date = new Date() }: ContactEmail) {
  const replyHref = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(`Re: ${subject}`)}`;
  const n = esc(name);
  const e = esc(email);
  const when = fmtDate(date);

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light only">
<title>${esc(subject)}: ${n}</title>
</head>
<body style="margin:0;padding:0;background:#FDF5F2;-webkit-text-size-adjust:100%;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${n}: ${esc(message.slice(0, 120))}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#FDF5F2;">
<tr><td align="center" style="padding:32px 16px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background:#FFFFFF;border-radius:24px;overflow:hidden;border:1px solid #F6D5CF;">
    <tr><td style="background:#140D0E;padding:28px 32px;">
      <span style="font-family:${SERIF};font-size:28px;line-height:1;color:#FDF5F2;">LadyCre<i style="color:#B4533F;font-style:italic;">AI</i>tive</span>
      <div style="font-family:${FONT};font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#C9A8A1;padding-top:10px;">New message from your portfolio</div>
    </td></tr>
    <tr><td style="padding:32px 32px 8px 32px;font-family:${FONT};">
      <span style="display:inline-block;background:#F6D5CF;color:#6B2A1F;font-size:12px;font-weight:600;letter-spacing:.04em;padding:6px 12px;border-radius:999px;">${esc(subject)}</span>
      <h1 style="margin:18px 0 4px 0;font-family:${FONT};font-size:24px;line-height:1.25;font-weight:700;color:#140D0E;">${n}</h1>
      <a href="mailto:${e}" style="font-size:15px;color:#B4533F;text-decoration:none;">${e}</a>
    </td></tr>
    <tr><td style="padding:20px 32px 8px 32px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#FDF5F2;border-radius:16px;border:1px solid #F6D5CF;">
        <tr><td style="padding:20px 22px;font-family:${FONT};font-size:15px;line-height:1.6;color:#2A1D1E;white-space:pre-wrap;word-break:break-word;">${esc(message)}</td></tr>
      </table>
    </td></tr>
    <tr><td style="padding:24px 32px 32px 32px;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
        <td style="background:#140D0E;border-radius:999px;">
          <a href="${replyHref}" style="display:inline-block;padding:14px 26px;font-family:${FONT};font-size:15px;font-weight:600;color:#FDF5F2;text-decoration:none;">Reply to ${n} &rarr;</a>
        </td>
      </tr></table>
    </td></tr>
    <tr><td style="padding:18px 32px;border-top:1px solid #F6D5CF;font-family:${FONT};font-size:12px;line-height:1.5;color:#8A7471;">
      Sent from the contact form on <a href="https://ladycreaitive.vercel.app" style="color:#8A7471;">ladycreaitive.vercel.app</a> &middot; ${esc(when)}${locale ? ` &middot; ${esc(locale.toUpperCase())}` : ""}
    </td></tr>
  </table>
</td></tr>
</table>
</body>
</html>`;

  const text = [
    "New message from your portfolio (LadyCreAItive)",
    "",
    `Subject: ${subject}`,
    `From: ${name} <${email}>`,
    "",
    message,
    "",
    `Reply: ${email}`,
    `Sent from the contact form on ladycreaitive.vercel.app · ${when}`,
  ].join("\n");

  return { html, text };
}
