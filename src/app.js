const cookieParser = require("cookie-parser");
const express = require("express")
const authRouter = require("./routers/auth.router")
const linkRouter = require("./routers/url.router")

const app = express()

app.use(express.json())
app.use(cookieParser())

app.use("/api/auth" , authRouter)
app.use("/link", linkRouter)

module.exports = app;