const express = require("express")
const { Login } = require("../controller/User.controller.js")
const route = express.Router()

route.post("/login", Login)

module.exports = route