import express from "express";

import {
    getSpeakers,
    createSpeaker,
    updateSpeaker,
    deleteSpeaker,
} from "../controllers/speakerController.js";
import { authenticate } from "../middlewares/auth.middleware.js";

const router = express.Router();

// menampilkan data speaker
router.get("/", getSpeakers);

// menyimpan data speaker (protected)
router.post("/", authenticate, createSpeaker);

// mengupdate data speaker berdasarkan id (protected)
router.put("/:id", authenticate, updateSpeaker);

// menghapus data speaker berdasarkan id (protected)
router.delete("/:id", authenticate, deleteSpeaker);

export default router;