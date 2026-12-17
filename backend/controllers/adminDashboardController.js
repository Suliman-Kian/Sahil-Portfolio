
const pool = require("../config/db");

// ======================================
// GET ALL CONTACT MESSAGES
// ======================================

const getContactMessages = async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT
                id,
                name,
                email,
                subject,
                message,
                is_read,
                created_at
             FROM contact_messages
             ORDER BY created_at DESC`
        );

        return res.status(200).json({
            success: true,
            total: result.rows.length,
            messages: result.rows
        });

    } catch (error) {
        console.error("Get Messages Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to retrieve messages."
        });
    }
};

// MARK CONTACT MESSAGE AS READ
const markMessageAsRead = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            `UPDATE contact_messages
             SET is_read = TRUE
             WHERE id = $1
             RETURNING *`,
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Message not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Message marked as read.",
            data: result.rows[0]
        });

    } catch (error) {
        console.error("Mark Message Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to update message."
        });
    }
};

// DELETE CONTACT MESSAGE
const deleteContactMessage = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            `DELETE FROM contact_messages
             WHERE id = $1
             RETURNING id`,
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Message not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Message deleted successfully."
        });

    } catch (error) {
        console.error("Delete Message Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to delete message."
        });
    }
};

module.exports = {
    getContactMessages,
    markMessageAsRead,
    deleteContactMessage
};