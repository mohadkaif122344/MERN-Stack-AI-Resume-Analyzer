import express from "express";
import { getMessage } from "../controller/Message.Controller.js";

const router = express.Router();

router.get("/", getMessage);

export default router;