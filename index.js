const express = require("express")
const dotenv = require("dotenv")

dotenv.config()

const PORT = process.env.PORT

const app = express()

app.get("/", (req, res) => {
    res.send("Hello World")
})

app.get("/login", (req, res) => {
    res.send("<h1>Please Login</h1>")
})

app.listen(PORT, () => {
    console.log(`App is running on port ${PORT}`)
})