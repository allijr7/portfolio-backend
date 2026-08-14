const express = require("express")
const cors = require("cors")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

const app = express()
const PORT = 5000
const JWT_SECRET = "replace-this-with-a-long-random-string"

app.use(cors())
app.use(express.json())

const skills = ["HTML/CSS/JS", "React.js", "Node.js/Express.js", "MySQL" ]

const projects = [
    {
        title: "Project Website",
        description: "A responsive portfolio website built HTML, CSS, and JavaScript showcasing my skills and projects."
    }
]

const contact = []

const users = [
    {
        username: "admin",
        passwordHash: bcrypt.hashSync("1234", 10) // Replace with a secure password
    }
]

app.get("/", (req, res) => {
    res.send("Portfolio backend is running")
})

app.get("/api/skills", (req, res) => {
    res.json(skills)
})

app.get("/api/projects", (req, res) => {
    res.json(projects)
})

app.post("/api/contact", (req, res) => {
    const { name, email, message } = req.body
    const newMessage = { name, email, message, date: new Date() }
    contact.push(newMessage)
    console.log("New message received:", newMessage)
    res.json({ success: true, message: "Message received successfully" })
}) 

app.get("/api/contact", (req, res) => {
    res.json(contact)
})

app.post("/api/login", (req, res) => {
    const { username, password } = req.body
    const user = users.find(u => u.username === username)

    if (!user) {
        return res.status(401).json({ success: false, message: "Invalid username or password" })
    }

    const passwordMatches = bcrypt.compareSync(password, user.passwordHash)
    
if (!passwordMatches) {
        return res.status(401).json({ success: false, message: "Invalid username or password" })
    }

    const token = jwt.sign({ username: user.username }, JWT_SECRET, { expiresIn: "1h" })
    res.json({ success: true, token })
})

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
})