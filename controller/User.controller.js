const { SendMail } = require("../services/SendMail")

const Login = async (req, res) => {
    const { username, email } = req.body
    try {
        if (!username || !email) {
            return res.json({
                success: false,
                message: "username or email must be required"
            })
        }

        const result = await SendMail(
            email,
            "Test NodeMailer",
            `Hello User ${username}`,
            `<h1>My H1 ${username} and ${email}</h1>`
        )
        

        res.json({
            sucess: true,
            data: result
        })
    } catch (error) {
        return res.json({
            success: false,
            message: error.message
        })
    }
}

module.exports = { Login }