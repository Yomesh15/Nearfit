import express from "express";
import { savecontact } from "../Controllers/contact.controller.js";

const router = express.Router();

router.post("/contact", savecontact);

export default router;
