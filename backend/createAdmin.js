require("dotenv").config();

const pool = require("./config/db");
const bcrypt = require("bcryptjs");

const createAdmin = async () => {
    try {
        const { ADMIN_USERNAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

        if (!ADMIN_USERNAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
            throw new Error("Admin environment variables are missing.");
        }

        const existingAdmin = await pool.query(
            "SELECT id FROM admin_users WHERE username = $1 OR email = $2",
            [ADMIN_USERNAME, ADMIN_EMAIL]
        );

        if (existingAdmin.rows.length > 0) {
            console.log("Admin account already exists.");
            return;
        }

        const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 12);

        const result = await pool.query(
            `INSERT INTO admin_users (username, email, password_hash)
             VALUES ($1, $2, $3)
             RETURNING id, username, email, created_at`,
            [ADMIN_USERNAME, ADMIN_EMAIL, passwordHash]
        );

        console.log("Admin created successfully!");
        console.log(result.rows[0]);

    } catch (error) {
        console.error("Admin creation failed:", error.message);
        process.exitCode = 1;
    } finally {
        await pool.end();
    }
};

createAdmin();