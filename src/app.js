const express = require("express")
const app = express()

const UserRoute = require("../routes/User.route.js")

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use("/User", UserRoute)

app.get("/", (req, res) => {
    res.send("Hello From Default Route")
})


module.exports = { app }