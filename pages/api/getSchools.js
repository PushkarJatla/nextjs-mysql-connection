import mysql from "mysql2/promise";

export default async function handler(req, res) {
    if (req.method !== "GET") {
        return res.status(405).json({ message: "Method not allowed" });
    }

    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            port: process.env.DB_PORT,  
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME,
        });

        const [rows] = await connection.execute("SELECT * FROM schools");
        await connection.end();

        return res.status(200).json(rows);
    } catch (error) {
        console.error("API Error:", error);
        return res.status(500).json({ message: "Something went wrong" });
    }
}
