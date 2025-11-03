const express = require("express");
const path = require("path");
const http = require("http");
const { Server } = require("socket.io");
const rateLimit = require("express-rate-limit");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.json());

const limiter = rateLimit({
    windowMs: 10 * 1000, // 
    max: 10,
    message: "Server is busy, please try again later."
});


app.use(limiter);

const userAgentCounts = {
    "Postman": 0,
    "Thunder Client": 0,
    "Chrome Browser": 0,
    "Edge Browser": 0,
    "curl": 0,
    "Other": 0
};


function categorizeUserAgent(ua) {
    if (ua.includes("PostmanRuntime")) return "Postman";
    if (ua.includes("Thunder Client")) return "Thunder Client";
    if (ua.includes("Chrome") && !ua.includes("Edge")) return "Chrome Browser";
    if (ua.includes("Edge")) return "Edge Browser";
    if (ua.includes("curl")) return "curl";
    return "Other";
}


app.use((req, res, next) => {
    const ua = req.headers['user-agent'] || "";
    const category = categorizeUserAgent(ua);
    userAgentCounts[category]++;
    

    io.emit("updateCounts", userAgentCounts);
    
    next();
});


app.get("/analytics/user-agents", (req, res) => {
    res.json(userAgentCounts);
});


app.get("/analytics", (req, res) => {
    res.sendFile(path.join(__dirname, "chart.html"));
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
