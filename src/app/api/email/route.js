import nodemailer from 'nodemailer';

export async function POST(req) {
    try {
        const { to, subject, text } = await req.json();

        let transporter = nodemailer.createTransport({
            host: "mail5016.site4now.net",
            port: 465,
            secure: true, // Must be true for SSL
            auth: {
                user: "hr@recopsys.com",
                pass: "Root@pass1",
            },
            tls: {
                rejectUnauthorized: false, // Try to prevent self-signed certificate errors
            },
        });
        

        let mailOptions = {
            from: '"Your Name" <hr@recopsys.com>',
            to,
            subject,
            text,
        };

        let info = await transporter.sendMail(mailOptions);

        return Response.json({ message: "Email sent successfully", info });
    } catch (error) {
        return Response.json({ error: error.message }, { status: 500 });
    }
}
