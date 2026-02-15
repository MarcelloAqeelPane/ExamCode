import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Videos from "./pages/Videos";
import VideoDetail from './pages/VideoDetail';
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import ProtectedRoute from "./routes/ProtectedRoute";
import React from "react";
import "./app.css";

function App() {
    return (
        <BrowserRouter>
            <Header />
            <main className="main">
                <Routes>
                    <Route path="/" element={<Login/>} />
                    <Route path="/login" element={<Login/>} />
                    <Route path="/register" element={<Register/>} />
                    <Route path="/profile" element={<ProtectedRoute><Profile/></ProtectedRoute>} />

                    <Route path="/home" element={<Home />} />
                    <Route path="/videos" element={<Videos />} />
                    <Route path="/videos/:id" element={<VideoDetail />} />
                </Routes>
            </main>
            <Footer />
        </BrowserRouter>
    )
}
export default App;
export let usersCart = [];
