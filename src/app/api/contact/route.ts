import { NextResponse } from 'next/server';
import { Resend } from 'resend';

// Simple email regex validation pattern
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, message, honeypot } = body;

    // 1. Honeypot check for basic anti-spam protection
    if (honeypot && honeypot.trim() !== '') {
      // Silently accept honeypot submissions to avoid informing spammers
      return NextResponse.json({ success: true, message: 'Message sent successfully.' });
    }

    // 2. Server-side validation
    const trimmedName = typeof name === 'string' ? name.trim() : '';
    const trimmedEmail = typeof email === 'string' ? email.trim() : '';
    const trimmedMessage = typeof message === 'string' ? message.trim() : '';

    if (!trimmedName || trimmedName.length > 100) {
      return NextResponse.json(
        { success: false, error: 'Please provide a valid name (up to 100 characters).' },
        { status: 400 }
      );
    }

    if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail) || trimmedEmail.length > 255) {
      return NextResponse.json(
        { success: false, error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    if (!trimmedMessage || trimmedMessage.length > 5000) {
      return NextResponse.json(
        { success: false, error: 'Please provide a message (up to 5,000 characters).' },
        { status: 400 }
      );
    }

    // 3. Verify server-side Resend API key
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error('[API /api/contact Error]: RESEND_API_KEY environment variable is not configured.');
      return NextResponse.json(
        { success: false, error: 'Email service is currently unconfigured.' },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);

    // Sender configuration: Preferred verified domain sender or onboarding fallback
    const sender = process.env.RESEND_FROM_EMAIL || 'Nakulan Portfolio <onboarding@resend.dev>';
    const destination = 'nakulanr307@gmail.com';

    // 4. Send email via Resend
    const { data, error } = await resend.emails.send({
      from: sender,
      to: [destination],
      replyTo: trimmedEmail,
      subject: `New Portfolio Contact — ${trimmedName}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <style>
              body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #111210; color: #F3F1EA; padding: 24px; }
              .container { max-width: 600px; margin: 0 auto; background-color: #20211E; border: 1px solid #343530; border-radius: 8px; padding: 24px; }
              .header { font-family: monospace; font-size: 12px; color: #B66A4A; text-transform: uppercase; font-weight: bold; margin-bottom: 16px; border-b: 1px solid #343530; padding-bottom: 12px; }
              .field { margin-bottom: 16px; }
              .label { font-family: monospace; font-size: 11px; color: #A8A79F; text-transform: uppercase; margin-bottom: 4px; font-weight: bold; }
              .value { font-size: 14px; color: #F3F1EA; line-height: 1.5; white-space: pre-wrap; }
              .footer { margin-top: 24px; pt: 16px; border-top: 1px solid #343530; font-family: monospace; font-size: 11px; color: #6E6D66; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">New Portfolio Inquiry — nakulan.in</div>
              
              <div class="field">
                <div class="label">NAME</div>
                <div class="value">${escapeHtml(trimmedName)}</div>
              </div>

              <div class="field">
                <div class="label">EMAIL</div>
                <div class="value">${escapeHtml(trimmedEmail)}</div>
              </div>

              <div class="field">
                <div class="label">MESSAGE</div>
                <div class="value">${escapeHtml(trimmedMessage)}</div>
              </div>

              <div class="footer">
                Source: nakulan.in contact form<br/>
                Reply directly to this email to respond to ${escapeHtml(trimmedName)}.
              </div>
            </div>
          </body>
        </html>
      `,
      text: `New Portfolio Contact — ${trimmedName}\n\nNAME:\n${trimmedName}\n\nEMAIL:\n${trimmedEmail}\n\nMESSAGE:\n${trimmedMessage}\n\nSOURCE:\nnakulan.in contact form`,
    });

    if (error) {
      console.error('[API /api/contact Resend Error]:', error);
      return NextResponse.json(
        { success: false, error: 'Failed to deliver message.' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      id: data?.id,
      message: 'Message delivered successfully.',
    });

  } catch (err) {
    console.error('[API /api/contact Exception]:', err);
    return NextResponse.json(
      { success: false, error: 'An unexpected server error occurred.' },
      { status: 500 }
    );
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
