const express = require("express");

const app = express();


// GET
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/index.html");
});


// POST
app.post("/", (req, res) => {
    res.send("POST request received");
});


// PUT
app.put("/", (req, res) => {
    res.send("PUT request received");
});


// DELETE
app.delete("/", (req, res) => {
    res.send("DELETE request received");
});


app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});