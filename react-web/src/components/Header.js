import React from "react";
import "./header.css";
import {Link} from "react-router-dom";

export default function Header() {
    return (
        <header className="header">
            <div className="brand">
                ✦ The Woodworking Flowers ✦
            </div>
            <nav className="nav">
                <Link to="/profile">
                    Profile &#x1F464;
                </Link>
                <Link to="/home">
                    Home &#x1F3E0;
                </Link>
                <Link to="/videos">
                    Videos  &#x1F4F9;
                </Link>
            </nav>
        </header>
    );
}