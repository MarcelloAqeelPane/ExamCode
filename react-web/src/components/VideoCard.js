import React from "react";
import "./videoCard.css";

export default function VideoCard({title, video_id, onClick}) {
    return (
        <article className="video-card" onClick={onClick} role="buttom" tabIndex={0}>
            <img src={"https://img.youtube.com/vi/" + video_id + "/maxresdefault.jpg"} alt={title} className="video-image" />
            <div className="video-info">
                <h3 className="video-title">{title}</h3>
                <button className="button">More Details</button>
            </div>
        </article>
    )
}