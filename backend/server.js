const express = require("express");
const cors = require("cors");
const { rateLimit } = require("express-rate-limit");

require("dotenv").config();

const contactRoutes = require("./routes/contactRoutes");
const adminRoutes = require("./routes/adminRoutes");
const adminDashboardRoutes = require("./routes/adminDashboardRoutes");
const helmet = require("helmet");
const app = express();
app.set("trust proxy", 1);
const PORT = process.env.PORT || 5000;

// Middleware

app.use(cors({
    origin: [
        "http://127.0.0.1:5500",
        "http://localhost:5500",
        "http://127.0.0.1:5501",
        "http://localhost:5501",
        "https://sahil-portfolio-deuv.onrender.com"
    ]
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Contact Rate Limiter
const contactLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many messages. Please try again after 15 minutes."
    }
});

// Home API
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Sahil Portfolio Backend is running!"
    });
});

// Health Check
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        status: "Server is healthy"
    });
});

// Routes
app.use("/api/contact", contactLimiter, contactRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/admin/dashboard", adminDashboardRoutes);

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});