import fs from "fs";
import csv from "csv-parser";
import { sendBulkEmail } from "../services/mail.service.js";

export const readCsv = (req, res) => {
    if (!req.file) return res.status(400).send("No file uploaded.");

    const results = [];
    fs.createReadStream(req.file.path)
        .pipe(csv())
        .on("data", (data) => results.push(data))
        .on("end", () => {
            fs.unlinkSync(req.file.path);
            res.json(results);
        })
        .on("error", (err) => {
            if (fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
            res.status(500).send(err.message);
        });
};

export const bulkSend = async (req, res) => {
    const { recipients, subject, html } = req.body;
    
    if (!recipients || !recipients.length) {
        return res.status(400).send("No recipients provided.");
    }

    try {
        const result = await sendBulkEmail({ recipients, subject, html });
        console.log(`\n📊 Bulk Summary: ${result.message}\n`);
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
