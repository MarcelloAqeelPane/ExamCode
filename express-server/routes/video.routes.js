import { Router } from "express";
import { listVideos, getVideo, createVideo, updateVideo, deleteVideo } from "../controllers/video.controller.js";

const router = Router();
router.get('/', listVideos);
router.get('/:id', getVideo);
router.post('/', createVideo);
router.put('/:id', updateVideo);
router.delete('/:id', deleteVideo);

export default router;