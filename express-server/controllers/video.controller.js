import Video from "../models/Video.js"

// GET /api/videos
export const listVideos = async(req, res, next) => {
    try {
        const videos = await Video.find().sort({ createdAt: -1 });
        res.json(videos);
    } catch(err) { next(err); }
};

// GET /api/videos/:id
export const getVideo = async(req, res, next) => {
    try {
        const video = await Video.findById(req.params.id);
        if(!video) return res.status(404).json({ message: 'Video not found' });
        res.json(video);
    } catch(err) { next(err); }
};

// POST /api/videos
export const createVideo = async(req, res, next) => {
    try {
        const { name, image, video_id, description } = req.body;
        if (!(name || video_id) == null) {
            res.status(400);
            return next(new Error("Fields 'name' and 'video_id' are required"));
        }
        const video = await Video.create({ name, image, video_id, description });
        res.status(201).json(video);
    } catch(err) {
        next(err); }
}

// PUT /api/videos/:id
export const updateVideo = async(req, res, next) => {
    try {
        const {name, image, video_id, description} = req.body;
        const video = await Video.findByIdAndUpdate(
            req.params.id,
            {name, image, video_id, description},
            {new: true, runValidators: true}
        );
        if (!video) return res.status(404).json({message: 'Video not found'});
        res.json(video);
    } catch (err) {
        next(err);
    }
}

// DELETE /api/videos/:id
export const deleteVideo = async(req, res, next) => {
    try {
        const r = await Video.findByIdAndDelete(req.params.id);
        if(!r) return res.status(404).json({ message: 'Video not found' });
        res.json({ message: 'Video deleted.' });
    } catch(err) { next(err); }
};