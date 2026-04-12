import { generateSupportId } from "../helpers";
import { sendEMail } from "../mailService";

export const sendSupportEmail = async (data: any) => {
    const supportId = generateSupportId();
    const html = `
    <div style="font-family: Arial, sans-serif; background:#f4f6f8; padding:20px;">
        <div style="max-width:650px; margin:auto; background:white; border-radius:14px; overflow:hidden; box-shadow:0 12px 30px rgba(0,0,0,0.08);">
            <div style="background:linear-gradient(135deg,#10b981,#047857); padding:20px; color:white;">
                <h2 style="margin:0;">${data.companyName}</h2>
                <p style="margin:5px 0 0; font-size:13px; opacity:0.9;">
                    ${data.companyAddress}<br />
                    ${data.companyPhone}
                    ${data.companyEmail ? `<br />📧 ${data.companyEmail}` : ""}
                </p>
            </div>
            <div style="padding:20px 20px 0;">
                <h3 style="margin:0; color:#111827;">📩 New Support Request [${supportId}]</h3>
                <p style="margin:5px 0 0; font-size:14px; color:#6b7280;">
                    A user has submitted a support request
                </p>
            </div>
            <div style="padding:20px;">
                <table style="width:100%; border-collapse:collapse;">
                    <tr>
                        <td style="padding:10px 0; color:#6b7280;">👤 Name</td>
                        <td style="padding:10px 0; font-weight:bold; color:#111827;">${data.name}</td>
                    </tr>
                    <tr>
                        <td style="padding:10px 0; color:#6b7280;">📧 Email</td>
                        <td style="padding:10px 0;">
                            <a href="mailto:${data.email}" style="color:#10b981; text-decoration:none;">${data.email}</a>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding:10px 0; color:#6b7280;">📝 Subject</td>
                        <td style="padding:10px 0; font-weight:500;">${data.subject}</td>
                    </tr>
                </table>
                <div style="margin-top:20px;">
                    <p style="color:#6b7280; margin-bottom:8px;">💬 Message</p>
                    <div style="background:#f9fafb; padding:15px; border-radius:8px; border:1px solid #e5e7eb; color:#111827; line-height:1.6;">
                        ${data.message.replace(/\n/g, "<br />")}
                    </div>
                </div>
                <div style="margin-top:20px; text-align:center;">
                    <a href="mailto:${data.email}" style="display:inline-block; padding:12px 18px; background:#10b981; color:white; border-radius:8px; text-decoration:none; font-weight:500;">
                        Reply to ${data.name}
                    </a>
                </div>
            </div>
            <div style="padding:15px; text-align:center; font-size:12px; color:#9ca3af; border-top:1px solid #e5e7eb;">
                © ${new Date().getFullYear()} Deyaka • All rights reserved <br />
                Sent on ${new Date().toLocaleString()}
            </div>
        </div>
    </div>
    `;
    const sentMail = await sendEMail({ to: "suhassrao005@gmail.com", subject: `Support [${supportId}] : ${data.subject}`, html: html });
    if (sentMail?.accepted.includes("suhassrao005@gmail.com")) {
        const replyHtml = `
            <div style="font-family: Arial, sans-serif; background:#f4f6f8; padding:20px;">
            <div style="max-width:650px; margin:auto; background:white; border-radius:14px; overflow:hidden; box-shadow:0 12px 30px rgba(0,0,0,0.08);">
                <div style="background:linear-gradient(135deg,#10b981,#047857); padding:20px; color:white;">
                    <h2 style="margin:0;">${data.companyName}</h2>
                    <p style="margin:5px 0 0; font-size:13px; opacity:0.9;">
                        ${data.companyAddress}<br />
                        ${data.companyPhone}
                        ${data.companyEmail ? `<br />📧 ${data.companyEmail}` : ""}
                    </p>
                </div>
                <div style="padding:20px;">
                    <h3 style="margin:0; color:#111827;">✅ Support Request Received</h3>
                    <p style="margin:8px 0 0; font-size:14px; color:#6b7280;">
                        Hi <b>${data.name}</b>, your request has been successfully created.
                    </p>
                </div>
                <div style="padding:0 20px 20px;">
                    <div style="background:#ecfdf5; border:1px solid #a7f3d0; padding:15px; border-radius:10px; text-align:center;">
                        <p style="margin:0; font-size:14px; color:#065f46;">🎫 Support Request ID</p>
                        <h2 style="margin:5px 0 0; color:#047857;">${supportId}</h2>
                    </div>
                    <div style="margin-top:20px; background:#f0f9ff; border:1px solid #bae6fd; padding:15px; border-radius:10px;">
                        <p style="margin:0; font-size:14px; color:#0369a1;">
                            👨‍💼 You have been assigned a support staff or team
                        </p>
                        <p style="margin:5px 0 0; font-weight:bold; color:#0c4a6e;">
                            Support Team 
                        </p>
                        <p style="margin:5px 0 0; font-size:13px;">📧 suhassrao005@gmail.com</p>
                        <p style="margin:5px 0 0; font-size:13px;">📞 +91 70195 32563</p>
                    </div>
                    <div style="margin-top:20px; color:#374151; font-size:14px; line-height:1.6;">
                        <p>
                            Thank you for contacting <b>Deyaka</b>. Our team will review your request and typically respond within
                            <b>24 - 48 hours</b>.
                        </p>
                        <p>
                            Please keep your <b>Support ID (${supportId})</b> for future reference.
                        </p>
                    </div>
                    <div style="margin-top:20px;">
                        <p style="color:#6b7280; margin-bottom:8px;">📄 Your Message</p>
                        <div style="background:#f9fafb; padding:15px; border-radius:8px; border:1px solid #e5e7eb;">
                            <p style="margin:0;"><b>Subject:</b> ${data.subject}</p>
                            <p style="margin-top:10px;">${data.message.replace(/\n/g, "<br />")}</p>
                        </div>
                    </div>
                    <p style="margin-top:20px; font-size:13px; color:#6b7280;">
                        You can directly contact your assigned support staff for further assistance.
                    </p>
                </div>
                <div style="padding:15px; text-align:center; font-size:12px; color:#9ca3af; border-top:1px solid #e5e7eb;">
                    © ${new Date().getFullYear()} Deyaka • All rights reserved <br />
                    Sent on ${new Date().toLocaleString()} <br /><br />
                    <span style="color:#ef4444; font-weight:500;">
                        ⚠️ This is an automated email. Please do not reply to this message.
                    </span>
                </div>
            </div>
        </div>
        `;
        const sentReplyMail = await sendEMail({ to: data.email, cc: data.companyEmail, subject: `Support [${supportId}] : Support Request Received`, html: replyHtml });

        return (sentReplyMail && sentReplyMail.accepted.length > 0) ?? false;
    }
    return false;
};
