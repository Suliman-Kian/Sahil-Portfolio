const pool = require("../config/db");

// Save Contact Message
const createContact = async (req, res) => {
    try {
        let { name, email, subject, message } = req.body;

        // Check required fields
        if (!name || !email || !message) {
            return res.status(400).json({
                success: false,
                message: "Name, email, and message are required."
            });
        }

        // Trim input values
        name = String(name).trim();
        email = String(email).trim().toLowerCase();
        subject = subject ? String(subject).trim() : null;
        message = String(message).trim();

        // Validate empty values
        if (!name || !email || !message) {
            return res.status(400).json({
                success: false,
                message: "Fields cannot contain only spaces."
            });
        }

        // Validate maximum lengths
        if (name.length > 100 || email.length > 150 ||
            (subject && subject.length > 200) ||
            message.length > 5000) {
            return res.status(400).json({
                success: false,
                message: "One or more fields exceed the allowed length."
            });
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email address."
            });
        }

        // Save message to PostgreSQL
        const result = await pool.query(
            `INSERT INTO contact_messages
            (name, email, subject, message)
            VALUES ($1, $2, $3, $4)
            RETURNING *`,
            [name, email, subject, message]
        );

        return res.status(201).json({
            success: true,
            message: "Your message was sent successfully!",
            data: result.rows[0]
        });

    } catch (error) {
        console.error("Contact Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Something went wrong."
        });
    }
};

module.exports = {
    createContact
};