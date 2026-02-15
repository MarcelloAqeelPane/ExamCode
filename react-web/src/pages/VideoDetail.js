import {Link, useParams} from "react-router-dom";
import React from "react";
import axios from "axios";

export default function VideoDetail() {
    let { id } = useParams();
    const [video, setVideo] = React.useState(null);

    React.useEffect(() => {
        // Fetch the specific video by ID from your API
        axios.get(`http://localhost:5000/api/videos/${id}`)
            .then(res => setVideo(res.data))
            .catch(err => console.error(err));
    }, [id]);

    if (!video) return <p>Loading...</p>;

    return (
        <section className="page-section">
            <h2>Video - {video.name}</h2>
            <iframe width="560" height="315" src={"https://www.youtube.com/embed/" + video.video_id}
                    title="YouTube video player" frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen></iframe>
            <p>Complete video information will appear here</p>
            <nav className="nav">
                <Link to="/videos">
                    Back to Videos &#x1F4F9;
                </Link>
            </nav>
        </section>
    );
}