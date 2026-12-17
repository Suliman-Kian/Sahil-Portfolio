const express = require("express");
const router = express.Router();

const authenticateAdmin = require("../middleware/authMiddleware");

const {
    getContactMessages,
    markMessageAsRead,
    deleteContactMessage
} = require("../controllers/adminDashboardController");

// Get Contact Messages
router.get(
    "/messages",
    authenticateAdmin,
    getContactMessages
);

// Mark Message as Read
router.patch(
    "/messages/:id/read",
    authenticateAdmin,
    markMessageAsRead
);

// Delete Contact Message
router.delete(
    "/messages/:id",
    authenticateAdmin,
    deleteContactMessage
);

module.exports = router;