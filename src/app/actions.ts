'use server'

import { transporter } from "@/utils/nodemailer";

export async function enquiry(prevState: unknown, formData: FormData) {
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const message = formData.get('message') as string;
    
    if(!name) return { success: false, message: 'Name is required' }
    if(!email) return { success: false, message: 'Email is required' }
    if(!message) return { success: false, message: 'Message is required' }

    const escapeHtml = (value: string) =>
        value
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message);

    const currentYear = new Date().getFullYear();


    const emailHtml = `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>New Portfolio Enquiry</title>
        </head>
        
        <body style="
            margin: 0;
            padding: 0;
            background-color: #080b0a;
            font-family: Arial, Helvetica, sans-serif;
            color: #e5e7eb;
        ">
        
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0"
            style="background-color: #080b0a; padding: 40px 16px;">
        
            <tr>
                <td align="center">
        
                    <table role="presentation" width="600" cellspacing="0" cellpadding="0"
                        style="
                            width: 100%;
                            max-width: 600px;
                            background-color: #101513;
                            border: 1px solid #202a25;
                            border-radius: 12px;
                            overflow: hidden;
                        ">
        
                        <!-- Accent -->
                        <tr>
                            <td style="
                                height: 3px;
                                background-color: #34d399;
                                font-size: 0;
                                line-height: 3px;
                            ">&nbsp;</td>
                        </tr>
        
                        <!-- Header -->
                        <tr>
                            <td style="padding: 32px 40px 24px;">
        
                                <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                                    <tr>
                                        <td align="left">
                                            <p style="
                                                margin: 0;
                                                color: #f3f4f6;
                                                font-size: 16px;
                                                font-weight: 700;
                                                letter-spacing: -0.4px;
                                            ">
                                                KENNETH MATOVU<span style="color: #34d399;">.</span>
                                            </p>
        
                                            <p style="
                                                margin: 6px 0 0;
                                                color: #78847d;
                                                font-size: 10px;
                                                letter-spacing: 2px;
                                                text-transform: uppercase;
                                            ">
                                                Software Engineer · Portfolio
                                            </p>
                                        </td>
        
                                        <td align="right" valign="middle">
                                            <span style="
                                                display: inline-block;
                                                padding: 7px 10px;
                                                border: 1px solid #254638;
                                                border-radius: 20px;
                                                color: #6ee7b7;
                                                font-size: 10px;
                                                letter-spacing: 1px;
                                                text-transform: capitalize;
                                            ">
                                                New enquiry
                                            </span>
                                        </td>
                                    </tr>
                                </table>
        
                            </td>
                        </tr>
        
                        <!-- Main content -->
                        <tr>
                            <td style="padding: 28px 40px 36px;">
        
                                <p style="
                                    margin: 0 0 14px;
                                    color: #34d399;
                                    font-size: 11px;
                                    font-weight: 600;
                                    letter-spacing: 2px;
                                    text-transform: uppercase;
                                ">
                                    Incoming message / ${currentYear}
                                </p>
        
                                <h1 style="
                                    margin: 0 0 14px;
                                    color: #f9fafb;
                                    font-size: 30px;
                                    line-height: 1.25;
                                    letter-spacing: -1px;
                                    font-weight: 600;
                                ">
                                    Someone wants<br>to connect.
                                </h1>
        
                                <p style="
                                    margin: 0 0 32px;
                                    color: #9ca69f;
                                    font-size: 14px;
                                    line-height: 1.8;
                                ">
                                    A new message has arrived through your portfolio website.
                                    Here is everything you need to know.
                                </p>
        
                                <!-- Sender details -->
                                <table role="presentation" width="100%" cellspacing="0" cellpadding="0"
                                    style="
                                        background-color: #151d19;
                                        border: 1px solid #27362e;
                                        border-radius: 8px;
                                    ">
        
                                    <tr>
                                        <td style="padding: 22px 24px;">
        
                                            <p style="
                                                margin: 0 0 8px;
                                                color: #77877d;
                                                font-size: 10px;
                                                letter-spacing: 1.5px;
                                                text-transform: uppercase;
                                            ">
                                                From
                                            </p>
        
                                            <p style="
                                                margin: 0 0 20px;
                                                color: #f3f4f6;
                                                font-size: 17px;
                                                font-weight: 600;
                                            ">
                                                ${safeName}
                                            </p>
        
                                            <p style="
                                                margin: 0 0 8px;
                                                color: #77877d;
                                                font-size: 10px;
                                                letter-spacing: 1.5px;
                                                text-transform: uppercase;
                                            ">
                                                Email address
                                            </p>
        
                                            <p style="
                                                margin: 0;
                                                font-size: 14px;
                                            ">
                                                <a href="mailto:${safeEmail}" style="
                                                    color: #6ee7b7;
                                                    text-decoration: none;
                                                ">
                                                    ${safeEmail}
                                                </a>
                                            </p>
        
                                        </td>
                                    </tr>
                                </table>
        
                                <!-- Message -->
                                <div style="margin-top: 28px;">
        
                                    <p style="
                                        margin: 0 0 12px;
                                        color: #77877d;
                                        font-size: 10px;
                                        letter-spacing: 1.5px;
                                        text-transform: uppercase;
                                    ">
                                        Message
                                    </p>
        
                                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0"
                                        style="
                                            background-color: #0c110e;
                                            border-left: 2px solid #34d399;
                                        ">
                                        <tr>
                                            <td style="
                                                padding: 20px 22px;
                                                color: #d1d5db;
                                                font-size: 14px;
                                                line-height: 1.9;
                                                white-space: pre-wrap;
                                                word-break: break-word;
                                            ">
                                                ${safeMessage}
                                            </td>
                                        </tr>
                                    </table>
        
                                </div>
        
                                <!-- Reply CTA -->
                                <table role="presentation" cellspacing="0" cellpadding="0"
                                    style="margin-top: 32px;">
                                    <tr>
                                        <td style="
                                            background-color: #34d399;
                                            border-radius: 5px;
                                        ">
                                            <a href="mailto:${safeEmail}"
                                                style="
                                                    display: inline-block;
                                                    padding: 13px 22px;
                                                    color: #07120c;
                                                    font-size: 12px;
                                                    font-weight: 700;
                                                    text-decoration: none;
                                                    letter-spacing: 0.3px;
                                                ">
                                                Reply to enquiry &rarr;
                                            </a>
                                        </td>
                                    </tr>
                                </table>
        
                            </td>
                        </tr>
        
                        <!-- Footer -->
                        <tr>
                            <td style="
                                padding: 24px 40px;
                                border-top: 1px solid #202a25;
                                background-color: #0c100e;
                            ">
        
                                <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                                    <tr>
                                        <td>
                                            <p style="
                                                margin: 0 0 6px;
                                                color: #a1aaa4;
                                                font-size: 11px;
                                            ">
                                                Built with intention. Delivered with care.
                                            </p>
        
                                            <p style="
                                                margin: 0;
                                                color: #59645d;
                                                font-size: 10px;
                                            ">
                                                &copy; ${currentYear} Kenneth Matovu. All rights reserved.
                                            </p>
                                        </td>
        
                                        <td align="right" valign="middle">
                                            <a href="https://kennethmatovu.vercel.app"
                                                style="
                                                    color: #6ee7b7;
                                                    font-size: 11px;
                                                    text-decoration: none;
                                                ">
                                                Portfolio ↗
                                            </a>
                                        </td>
                                    </tr>
                                </table>
        
                            </td>
                        </tr>
        
                    </table>
        
                    <p style="
                        margin: 20px 0 0;
                        color: #4b554e;
                        font-size: 10px;
                        text-align: center;
                        letter-spacing: 0.5px;
                    ">
                        AUTOMATED NOTIFICATION · YOUR PORTFOLIO CONTACT FORM
                    </p>
        
                </td>
            </tr>
        </table>
        
        </body>
        </html>
    `;
    
    const options = {
        from: process.env.EMAIL,
        to: process.env.TO_EMAIL,
        replyTo: email,
        subject: 'An Enquiry From Your Portfolio Website',
        html: emailHtml
    }
    
    try {
        const info = await transporter.sendMail(options);
        const success = info.accepted.length > 0;
        return { success, message: success ? 'Enquiry sent successfully, I reach out to you as soon as I can.' : 'Failed to send enquiry, Please Try Again' }
    } catch (_) {
        console.error('Error Occurred: ', _);
        return { success: false, message: 'Failed to send enquiry, Please Try Again' }
    }
}