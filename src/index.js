const { PORT } = require("../Config/Config.js")
const { app } = require("./app.js")




app.listen(PORT, () => {
    console.log(`Server is Running on PORT ${PORT} `)
})