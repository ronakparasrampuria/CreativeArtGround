import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, productType, description, budget, deadline } = body;

    if (!name || !email || !productType || !description) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT) || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const artistEmail = process.env.ARTIST_EMAIL || "hello@creativeartground.com";

    // Email to Pradnya
    await transporter.sendMail({
      from: `"Creative Art Ground" <${process.env.SMTP_USER}>`,
      to: artistEmail,
      subject: `🎨 New Custom Order Request from ${name}`,
      html: `
        <div style="font-family: 'DM Sans', sans-serif; max-width: 600px; margin: 0 auto; background: #FBF8F3; border-radius: 16px; overflow: hidden;">
          <div style="background: linear-gradient(135deg, #C4714F, #C9A84C); padding: 32px; text-align: center;">
            <h1 style="color: white; font-size: 24px; margin: 0; font-family: Georgia, serif;">New Custom Order Request</h1>
          </div>
          <div style="padding: 32px;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr><td style="padding: 8px 0; color: #666; width: 40%;">Name</td><td style="padding: 8px 0; font-weight: 600; color: #2C1810;">${name}</td></tr>
              <tr><td style="padding: 8px 0; color: #666;">Email</td><td style="padding: 8px 0; font-weight: 600; color: #2C1810;"><a href="mailto:${email}" style="color: #C4714F;">${email}</a></td></tr>
              <tr><td style="padding: 8px 0; color: #666;">Phone</td><td style="padding: 8px 0; font-weight: 600; color: #2C1810;">${phone || "Not provided"}</td></tr>
              <tr><td style="padding: 8px 0; color: #666;">Product Type</td><td style="padding: 8px 0; font-weight: 600; color: #2C1810;">${productType}</td></tr>
              <tr><td style="padding: 8px 0; color: #666;">Budget</td><td style="padding: 8px 0; font-weight: 600; color: #2C1810;">${budget || "Not specified"}</td></tr>
              <tr><td style="padding: 8px 0; color: #666;">Deadline</td><td style="padding: 8px 0; font-weight: 600; color: #2C1810;">${deadline || "Flexible"}</td></tr>
            </table>
            <div style="background: white; border-radius: 12px; padding: 20px; margin-top: 20px;">
              <h3 style="color: #C4714F; margin: 0 0 10px 0; font-size: 14px; text-transform: uppercase; letter-spacing: 1px;">Description</h3>
              <p style="color: #2C1810; line-height: 1.7; margin: 0;">${description}</p>
            </div>
            <div style="margin-top: 24px; padding: 16px; background: rgba(196,113,79,0.1); border-radius: 12px;">
              <p style="margin: 0; color: #666; font-size: 14px;">Reply directly to this email to respond to the customer.</p>
            </div>
          </div>
        </div>
      `,
      replyTo: email,
    });

    // Confirmation email to customer
    await transporter.sendMail({
      from: `"Pradnya — Creative Art Ground" <${process.env.SMTP_USER}>`,
      to: email,
      subject: `✨ I've received your custom order request, ${name}!`,
      html: `
        <div style="font-family: 'DM Sans', sans-serif; max-width: 600px; margin: 0 auto; background: #FBF8F3; border-radius: 16px; overflow: hidden;">
          <div style="background: linear-gradient(135deg, #C4714F, #C9A84C); padding: 40px; text-align: center;">
            <h1 style="color: white; font-size: 28px; margin: 0 0 8px 0; font-family: Georgia, serif;">Thank you, ${name}!</h1>
            <p style="color: rgba(255,255,255,0.85); margin: 0; font-size: 16px;">Your custom order request has been received</p>
          </div>
          <div style="padding: 40px;">
            <p style="color: #2C1810; line-height: 1.8; font-size: 16px;">
              Hello ${name},<br><br>
              This is Pradnya from Creative Art Ground. I&apos;ve received your request for a <strong>${productType}</strong> and I&apos;m so excited to work on this with you!
            </p>
            <div style="background: white; border-radius: 16px; padding: 24px; margin: 24px 0; border-left: 4px solid #C4714F;">
              <h3 style="color: #C4714F; margin: 0 0 12px 0; font-family: Georgia, serif; font-size: 18px;">What happens next?</h3>
              <ol style="color: #2C1810; line-height: 2; margin: 0; padding-left: 20px;">
                <li>I&apos;ll review your request carefully (within 48 hours)</li>
                <li>I&apos;ll send you a personalised quote with timeline</li>
                <li>Once you&apos;re happy, I&apos;ll begin creating your piece</li>
                <li>Your handcrafted art will be shipped with care!</li>
              </ol>
            </div>
            <p style="color: #666; font-size: 14px; line-height: 1.8;">
              If you have any questions in the meantime, simply reply to this email or WhatsApp me at +91 98765 43210.
            </p>
            <div style="text-align: center; margin-top: 32px;">
              <a href="https://creativeartground.com/gallery" style="display: inline-block; background: linear-gradient(135deg, #C4714F, #C9A84C); color: white; padding: 14px 32px; border-radius: 100px; text-decoration: none; font-weight: 600; font-size: 15px;">
                Browse the Gallery
              </a>
            </div>
            <p style="color: #999; font-size: 13px; text-align: center; margin-top: 32px;">
              With love and paint,<br>
              <strong style="color: #2C1810;">Pradnya Barwade</strong><br>
              Creative Art Ground, Pune
            </p>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Custom order email error:", error);
    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 }
    );
  }
}
