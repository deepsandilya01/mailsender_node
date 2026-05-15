import { transporter } from "../config/mail.config.js";

export async function sendEmail({ to, subject, html, text = "" }) {
    const mailOptions = {
        from: process.env.GOOGLE_USER,
        to,
        subject,
        html,
        text
    };

    return await transporter.sendMail(mailOptions);
}

export async function sendBulkEmail({ recipients, subject, html }) {
    const startTime = Date.now();
    
    const validRecipients = recipients.filter(r => {
        const email = typeof r === 'string' ? r : (r.email || r.Email || r.address);
        return email && email.trim() !== "";
    });

    const sendPromises = validRecipients.map(recipient => {
        const to = typeof recipient === 'string' ? recipient : (recipient.email || recipient.Email || recipient.address);
        const name = typeof recipient === 'object' ? (recipient.name || recipient.Name) : null;
        
        return transporter.sendMail({
            from: process.env.GOOGLE_USER,
            to: name ? `${name} <${to}>` : to,
            subject,
            html
        }).then(() => ({ status: 'fulfilled', to }))
          .catch(err => ({ status: 'rejected', to, error: err.message }));
    });

    const results = await Promise.all(sendPromises);
    const endTime = Date.now();
    const timeTaken = ((endTime - startTime) / 1000).toFixed(2);
    
    const successCount = results.filter(r => r.status === 'fulfilled').length;
    const failedCount = results.filter(r => r.status === 'rejected').length;

    return {
        timeTaken,
        successCount,
        failedCount,
        results,
        message: `Completed in ${timeTaken}s. ✅ ${successCount} Success, ❌ ${failedCount} Failed.`
    };
}
