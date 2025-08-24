import nodemailer from 'nodemailer';

// Email configuration
const transporter = nodemailer.createTransport({
  service: 'gmail', // You can change this to other services
  auth: {
    user: process.env.EMAIL_USER, // Your email
    pass: process.env.EMAIL_APP_PASSWORD, // Your app password
  },
});

export async function sendVerificationEmail(email: string, token: string) {
  const verificationUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/auth/verify?token=${token}`;
  
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: '🎓 Campus Connect - Verify Your Email',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: linear-gradient(135deg, #1a1a2e, #16213e); color: white; border-radius: 20px; overflow: hidden;">
        <div style="background: linear-gradient(135deg, #8b5cf6, #10b981); padding: 40px 20px; text-align: center;">
          <h1 style="margin: 0; font-size: 32px; font-weight: bold;">Campus Connect</h1>
          <p style="margin: 10px 0 0; font-size: 18px; opacity: 0.9;">Where Indian Students Meet Opportunity</p>
        </div>
        
        <div style="padding: 40px 30px;">
          <h2 style="color: #10b981; margin-bottom: 20px; font-size: 24px;">Welcome to Campus Connect! 🚀</h2>
          
          <p style="font-size: 16px; line-height: 1.6; margin-bottom: 20px;">
            Thank you for registering with Campus Connect! We're excited to help you find amazing part-time opportunities and start earning crypto.
          </p>
          
          <p style="font-size: 16px; line-height: 1.6; margin-bottom: 30px;">
            To complete your registration and verify your email address, please click the button below:
          </p>
          
          <div style="text-align: center; margin: 40px 0;">
            <a href="${verificationUrl}" style="display: inline-block; background: linear-gradient(135deg, #8b5cf6, #a855f7); color: white; text-decoration: none; padding: 15px 40px; border-radius: 15px; font-size: 18px; font-weight: bold; box-shadow: 0 10px 30px rgba(139, 92, 246, 0.3);">
              Verify Email Address 🎓
            </a>
          </div>
          
          <p style="font-size: 14px; color: #94a3b8; margin-top: 30px; line-height: 1.6;">
            If the button doesn't work, copy and paste this link into your browser:<br>
            <a href="${verificationUrl}" style="color: #10b981; word-break: break-all;">${verificationUrl}</a>
          </p>
          
          <p style="font-size: 14px; color: #94a3b8; margin-top: 20px;">
            This verification link will expire in 24 hours for security reasons.
          </p>
          
          <div style="margin-top: 40px; padding-top: 30px; border-top: 1px solid #374151;">
            <p style="font-size: 14px; color: #94a3b8; margin: 0;">
              If you didn't create an account with Campus Connect, please ignore this email.
            </p>
          </div>
        </div>
        
        <div style="background: #0f172a; padding: 20px; text-align: center;">
          <p style="margin: 0; font-size: 14px; color: #64748b;">
            © 2025 Campus Connect. Empowering Indian students with opportunities.
          </p>
        </div>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    return { success: true };
  } catch (error) {
    console.error('Email sending failed:', error);
    return { success: false, error };
  }
}
