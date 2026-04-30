import express from "express";

const app = express();

app.get('/hello', (req, res) => {
    res.send({ message: "hello world" })
})

app.get('/second-hello', (req, res) => {
    res.send({ message: "hello world 2" })
})

app.get('/', (req, res) => {
    res.send("<h1>DEPLOYED!</h1>")
})

app.listen(3000, () => console.log("Server is listening on http://localhost:3000"))
