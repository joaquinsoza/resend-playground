export const EMAIL_SUBJECT = "Monthly Update — March 2026";

const FONT_STACK =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

const COLORS = {
  background: "#f4f4f7",
  surface: "#ffffff",
  accent: "#4F46E5",
  accentHover: "#4338CA",
  textPrimary: "#1a1a2e",
  textSecondary: "#4a4a68",
  textMuted: "#999999",
  border: "#e8e8ed",
} as const;

/**
 * Builds a polished, TABLE-based, inline-styled newsletter HTML string.
 * Compatible with Gmail, Outlook, and Apple Mail.
 *
 * @param name - Recipient's first name used in the greeting
 * @returns Full HTML document string ready for email delivery
 */
export function buildEmailHtml(name: string): string {
  return `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <meta name="x-apple-disable-message-reformatting" />
  <title>${EMAIL_SUBJECT}</title>
  <!--[if mso]>
  <noscript>
    <xml>
      <o:OfficeDocumentSettings>
        <o:PixelsPerInch>96</o:PixelsPerInch>
      </o:OfficeDocumentSettings>
    </xml>
  </noscript>
  <![endif]-->
</head>
<body style="margin:0;padding:0;background-color:${COLORS.background};font-family:${FONT_STACK};-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;">
  ${buildPreheader()}
  ${buildOuterTable(name)}
</body>
</html>`;
}

/** Hidden preheader text that shows in inbox previews */
function buildPreheader(): string {
  return `<div style="display:none;font-size:1px;color:${COLORS.background};line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;">
    Your March 2026 update is here — product highlights, metrics, and what's next.
  </div>`;
}

/** Outermost TABLE wrapper that centers the email at 600px */
function buildOuterTable(name: string): string {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:${COLORS.background};">
    <tr>
      <td align="center" style="padding:40px 16px;">
        ${buildContentTable(name)}
      </td>
    </tr>
  </table>`;
}

/** The 600px-wide content card containing header, body, CTA, and footer */
function buildContentTable(name: string): string {
  return `<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;width:100%;background-color:${COLORS.surface};border-radius:8px;overflow:hidden;border:1px solid ${COLORS.border};">
    ${buildHeader()}
    ${buildBody(name)}
    ${buildCtaRow()}
    ${buildDivider()}
    ${buildFooter()}
  </table>`;
}

function buildHeader(): string {
  return `<tr>
    <td style="background-color:${COLORS.accent};padding:32px 40px;text-align:center;">
      <h1 style="margin:0;font-size:24px;font-weight:700;color:#ffffff;font-family:${FONT_STACK};letter-spacing:-0.3px;">
        Acme Ventures
      </h1>
      <p style="margin:8px 0 0;font-size:13px;color:rgba(255,255,255,0.8);font-family:${FONT_STACK};">
        Monthly Investor Update &middot; March 2026
      </p>
    </td>
  </tr>`;
}

function buildBody(name: string): string {
  return `<tr>
    <td style="padding:40px 40px 0;">
      <p style="margin:0 0 20px;font-size:18px;font-weight:600;color:${COLORS.textPrimary};line-height:1.4;font-family:${FONT_STACK};">
        Hey ${name}!
      </p>
      <p style="margin:0 0 16px;font-size:15px;color:${COLORS.textSecondary};line-height:1.6;font-family:${FONT_STACK};">
        We hope this update finds you well. It has been an exciting month at Acme Ventures.
        We shipped several key features that our customers have been requesting, improved API
        response times by 40%, and crossed an important revenue milestone. The team is
        energized, and the momentum heading into Q2 feels strong.
      </p>
      <p style="margin:0 0 16px;font-size:15px;color:${COLORS.textSecondary};line-height:1.6;font-family:${FONT_STACK};">
        On the product side, we launched our new batch processing pipeline, which reduces
        delivery latency for high-volume senders. Early adopters are reporting a 3x throughput
        improvement with no additional configuration. We also rolled out enhanced analytics
        dashboards that give customers real-time visibility into open rates, click-through
        rates, and deliverability metrics.
      </p>
      <p style="margin:0 0 24px;font-size:15px;color:${COLORS.textSecondary};line-height:1.6;font-family:${FONT_STACK};">
        Looking ahead, our focus for next month centers on expanding our enterprise tier,
        deepening integrations with popular frameworks, and growing our developer community.
        We are confident that the foundation we have built positions us well for the quarters
        to come. As always, we deeply appreciate your continued support and partnership.
      </p>
    </td>
  </tr>`;
}

function buildCtaRow(): string {
  return `<tr>
    <td style="padding:0 40px 40px;" align="center">
      <!--[if mso]>
      <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="#" style="height:48px;v-text-anchor:middle;width:220px;" arcsize="10%" strokecolor="${COLORS.accent}" fillcolor="${COLORS.accent}">
        <w:anchorlock/>
        <center style="color:#ffffff;font-family:${FONT_STACK};font-size:15px;font-weight:600;">View Full Report</center>
      </v:roundrect>
      <![endif]-->
      <!--[if !mso]><!-->
      <a href="#" style="display:inline-block;background-color:${COLORS.accent};color:#ffffff;font-family:${FONT_STACK};font-size:15px;font-weight:600;text-decoration:none;padding:14px 32px;border-radius:6px;line-height:1;text-align:center;mso-hide:all;">
        View Full Report
      </a>
      <!--<![endif]-->
    </td>
  </tr>`;
}

function buildDivider(): string {
  return `<tr>
    <td style="padding:0 40px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
        <tr>
          <td style="border-top:1px solid ${COLORS.border};font-size:1px;line-height:1px;">&nbsp;</td>
        </tr>
      </table>
    </td>
  </tr>`;
}

function buildFooter(): string {
  return `<tr>
    <td style="padding:24px 40px 32px;text-align:center;">
      <p style="margin:0 0 8px;font-size:13px;color:${COLORS.textMuted};line-height:1.5;font-family:${FONT_STACK};">
        Acme Ventures, Inc. &middot; 123 Market Street &middot; San Francisco, CA 94105
      </p>
      <p style="margin:0;font-size:13px;color:${COLORS.textMuted};line-height:1.5;font-family:${FONT_STACK};">
        You are receiving this because you opted in to investor updates.
        <a href="#" style="color:${COLORS.textMuted};text-decoration:underline;">Unsubscribe</a>
      </p>
    </td>
  </tr>`;
}
