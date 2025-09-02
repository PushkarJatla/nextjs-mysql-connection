import mysql from "mysql2/promise";
import formidable from "formidable";
import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";

dotenv.config();

export const config = {
    api: {
        bodyParser: false,
    },
};

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ message: "Method not allowed" });
    }

    try {
        const form = formidable({ multiples: false, keepExtensions: true });

        const [fields, files] = await form.parse(req);
        console.log("Fields:", fields);
        console.log("Files:", files);

        const name = fields.name?.[0] || "";
        const address = fields.address?.[0] || "";
        const city = fields.city?.[0] || "";
        const state = fields.state?.[0] || "";
        const contact = fields.contact?.[0] || "";
        const email_id = fields.email_id?.[0] || "";

        console.log(process.env.DB_HOST)
        console.log(
            process.env.DB_USER)
        console.log(
            process.env.DB_PASSWORD)
        console.log(
            process.env.DB_NAME)
        console.log(
            process.env.DB_PORT)

        const file = Array.isArray(files.image) ? files.image[0] : files.image;
        if (!file) {
            return res.status(400).json({ message: "No image uploaded" });
        }

        const uploadResult = await cloudinary.uploader.upload(file.filepath, {
            folder: "schoolImages",
        });
        console.log("Cloudinary Upload:", uploadResult);

        const imageUrl = uploadResult.secure_url;

        const connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME,
            port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 3306,
        });

        await connection.execute(
            "INSERT INTO schools (name, address, city, state, phone, email, image) VALUES (?, ?, ?, ?, ?, ?, ?)",
            [name, address, city, state, contact, email_id, imageUrl]
        );

        await connection.end();

        console.log("School inserted successfully!");
        return res
            .status(200)
            .json({ message: "School added successfully", imageUrl });

    } catch (error) {
        console.error("API Error:", error);
        return res.status(500).json({ message: "Something went wrong" });
    }
}
