import React from "react";
import VideoCard from "../components/VideoCard";
import { useNavigate } from "react-router-dom";
import "./Videos.css";
import axios from "axios";

export default function Videos() {
    const [videos, setVideos] = React.useState([]);
    const navigate = useNavigate();

    React.useEffect(() => {
        axios.get("http://localhost:5000/api/videos")
            .then(res => {
                setVideos(res.data);
                console.log(res.data);
            })
            .catch(err => console.error("Fetch error:", err));
    }, []);

    return (
        <section className="page-section">
            <div className="toolbar">
                <h2>All Videos</h2>
                <input className="search" placeholder="Search Videos..."/>
            </div>
            <div className="videos-grid">
                {videos.map(video => (
                    <VideoCard key={video["_id"]} title={video.name} image={video.image} video_id={video.video_id} onClick={() => navigate(`/videos/${video["_id"]}`)} />
                ))}
            </div>
        </section>
    )
}