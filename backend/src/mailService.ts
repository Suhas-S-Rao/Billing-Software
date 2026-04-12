import nodemailer from "nodemailer";
const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "deyaka.billing.solution@gmail.com",
        pass: "sfbhmuasdgjgmeub",
    },
});

export const sendEMail = async ({ to, cc, subject, text, html }: { to: string; cc?: string; subject: string; text?: string; html?: string }) => {
    try {
        const info = await transporter.sendMail({
            from: `"Deyaka" <${process.env.EMAIL_USER}>`,
            to,
            cc,
            subject,
            text,
            html,
        });
        return info;
    } catch (error) {
        console.error("Email error:", error);
        return null;
    }
};
