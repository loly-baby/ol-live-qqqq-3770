import { NextResponse } from 'next/server';
import { z } from 'zod';
import { Resend } from 'resend';

const schema = z.object({
  name: z.string().min(1),
  company: z.string().optional().or(z.literal('')),
  email: z.string().email(),
  phone: z.string().optional().or(z.literal('')),
  teamSize: z.string().optional().or(z.literal('')),
  contentType: z.string().optional().or(z.literal('')),
  message: z.string().min(10),
  website: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const parsed = schema.safeParse(data);

    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid form submission.' }, { status: 400 });
    }

    if (parsed.data.website) {
      return NextResponse.json({ ok: true });
    }

    const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
    if (RESEND_API_KEY && CONTACT_TO_EMAIL && CONTACT_FROM_EMAIL) {
      const resend = new Resend(RESEND_API_KEY);
      await resend.emails.send({
        from: CONTACT_FROM_EMAIL,
        to: CONTACT_TO_EMAIL,
        subject: `New ClipOps AI inquiry from ${parsed.data.name}`,
        text: `Name: ${parsed.data.name}\nCompany: ${parsed.data.company || '-'}\nEmail: ${parsed.data.email}\nPhone: ${parsed.data.phone || '-'}\nTeam size: ${parsed.data.teamSize || '-'}\nContent type: ${parsed.data.contentType || '-'}\n\nMessage:\n${parsed.data.message}`,
      });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Unable to submit the form right now.' }, { status: 500 });
  }
}
