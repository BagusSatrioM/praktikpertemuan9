import Express from "express";

import { createEvent, deleteEvent, getEventById, getEvents, updateEvent } from "../controllers/eventController.js";
import { authenticate } from "../middlewares/auth.middleware.js";

const router = Express.Router();

router.get("/", getEvents); //1. menampilkan data event
router.post("/", authenticate, createEvent); //2. menyimpan data event (protected)
router.get("/:id", getEventById); //3. mengambil data event berdasarkan id
router.put("/:id", authenticate, updateEvent); //4. mengupdate data event berdasarkan id (protected)
router.delete("/:id", authenticate, deleteEvent); //5. menghapus data event berdasarkan id (protected)

export default router;