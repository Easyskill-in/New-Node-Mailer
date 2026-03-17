const nodemailer = require("nodemailer")
const { USER, PASS } = require("../Config/Config")

const transport = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
        user: USER,
        pass: PASS
    }
})

async function SendMail(to, subject, text, html) {
    try {
        const info = await transport.sendMail({
            from: USER,
            to,
            // cc: ["saurabhsharma12166@gmail.com", "idkxyz001@gmail.com"],
            // bcc: ["saurabhsharma12166@gmail.com", "idkxyz001@gmail.com"],
            subject,
            text,
            html
        })

        console.log("Message sent:", info.messageId);

        return info.messageId
    } catch (error) {
        console.log("Error  : ", error)
        return false
    }
}

module.exports = { SendMail }