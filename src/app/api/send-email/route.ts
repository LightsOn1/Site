import nodemailer from 'nodemailer';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    const { name, email, subject, message } = await request.json();

    const transporter = nodemailer.createTransport({
        service:'gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        },
    });

    const mailOptions = {
    from: `"${name}" <${process.env.EMAIL_USER}>`, // Melhor identificação
    replyTo: email, // Permite responder diretamente
    to: process.env.EMAIL_USER,
    subject: `[Site] ${subject}`,
    text: `De: ${name} <${email}>\n\n${message}`,
    html: `
      <p><strong>De:</strong> ${name} &lt;${email}&gt;</p>
      <p><strong>Assunto:</strong> ${subject}</p>
      <hr/>
      <p>${message.replace(/\n/g, '<br>')}</p>
    `
  };

    try {
        await transporter.sendMail(mailOptions);
        return NextResponse.json({ message: 'Email enviado com sucesso' }, {status: 200});
    } catch (error) {
        console.error('Error sending email:', error);
        return NextResponse.json({ error: 'Falha ao enviar email' }, { status: 500 });
    }
}