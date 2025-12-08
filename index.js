const express = require("express")
const dotenv = require("dotenv")

dotenv.config()

const PORT = process.env.PORT


const gitHubData = {
"login": "UmarSkh",
"id": 180018122,
"node_id": "U_kgDOCrrbyg",
"avatar_url": "https://avatars.githubusercontent.com/u/180018122?v=4",
"gravatar_id": "",
"url": "https://api.github.com/users/UmarSkh",
"html_url": "https://github.com/UmarSkh",
"followers_url": "https://api.github.com/users/UmarSkh/followers",
"following_url": "https://api.github.com/users/UmarSkh/following{/other_user}",
"gists_url": "https://api.github.com/users/UmarSkh/gists{/gist_id}",
"starred_url": "https://api.github.com/users/UmarSkh/starred{/owner}{/repo}",
"subscriptions_url": "https://api.github.com/users/UmarSkh/subscriptions",
"organizations_url": "https://api.github.com/users/UmarSkh/orgs",
"repos_url": "https://api.github.com/users/UmarSkh/repos",
"events_url": "https://api.github.com/users/UmarSkh/events{/privacy}",
"received_events_url": "https://api.github.com/users/UmarSkh/received_events",
"type": "User",
"user_view_type": "public",
"site_admin": false,
"name": "Mohammad Umar Shaikh",
"company": null,
"blog": "",
"location": null,
"email": null,
"hireable": null,
"bio": null,
"twitter_username": null,
"public_repos": 16,
"public_gists": 0,
"followers": 0,
"following": 0,
"created_at": "2024-08-31T11:17:19Z",
"updated_at": "2025-11-24T14:56:59Z"
}

const app = express()

app.get("/", (req, res) => {
    res.write("Welcome !\n")
    res.write("Go to /login or /github\n")
    res.end("Bye")
})

app.get("/login", (req, res) => {
    res.send("<h1>Please Login</h1>")
})

app.get("/github", (req, res) => {
    res.json(gitHubData)
})

app.listen(PORT, () => {
    console.log(`App is running on port ${PORT}`)
})