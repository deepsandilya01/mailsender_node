import express from "express";
import multer from "multer";
import { readCsv, bulkSend } from "../controllers/mail.controller.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/read-csv", upload.single("csv"), readCsv);
router.post("/send-bulk", bulkSend);

export default router;
