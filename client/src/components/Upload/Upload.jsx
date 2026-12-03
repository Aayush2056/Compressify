import { useRef, useState } from "react";
import { io } from "socket.io-client";
import API from "../../services/api.js";
import Progress from "../Progress/Progress.jsx";

import "./Upload.css";

function Upload() {
    const fileInputRef = useRef(null);
    const socketRef = useRef(null);

    const [file, setFile] = useState(null);
    const [quality, setQuality] = useState("medium");
    const [error, setError] = useState("");
    const [isDragging, setIsDragging] = useState(false);

    const [status, setStatus] = useState("idle");
    const [progress, setProgress] = useState(0);
    const [result, setResult] = useState(null);

    // Video Metadata
    const [metadata, setMetadata] = useState(null);

    const qualities = [
        {
            id: "low",
            title: "Low",
            description: "Smaller file size",
            speed: "Fast",
            icon: "⚡"
        },
        {
            id: "medium",
            title: "Medium",
            description: "Balanced quality",
            speed: "Recommended",
            icon: "⚖️"
        },
        {
            id: "high",
            title: "High",
            description: "Better video quality",
            speed: "Slower",
            icon: "✨"
        }
    ];

    // File Validation + Metadata
    const handleFile = async (selectedFile) => {
        if (!selectedFile) return;

        setError("");
        setMetadata(null);

        const extension = selectedFile.name
            .split(".")
            .pop()
            .toLowerCase();

        const allowedExtensions = [
            "mp4",
            "mov",
            "avi",
            "mkv",
            "webm"
        ];

        if (!allowedExtensions.includes(extension)) {
            setError("Please select a valid video file.");
            return;
        }

        if (selectedFile.size > 500 * 1024 * 1024) {
            setError("File size must be less than 500MB.");
            return;
        }

        setFile(selectedFile);
        setQuality("medium");
        setProgress(0);
        setResult(null);
        setStatus("idle");

       try {
    const formData = new FormData();
    const response = await API.post(
        "/api/videos/metadata",
        formData
    );
    setMetadata(response.data.metadata);

} catch (err) {
    console.error("Metadata Error:", err);
    setError(
        err.response?.data?.message ||
        "Unable to read video metadata."
    );
}
    };

    // Format File Size
    const formatSize = (size) => {
        if (size === undefined || size === null || isNaN(Number(size))) {
            return "0 KB";
        }

        if (size < 1024 * 1024) {
            return (size / 1024).toFixed(2) + " KB";
        }

        return (size / (1024 * 1024)).toFixed(2) + " MB";
    };

    // Socket Cleanup
    const cleanupSocket = () => {
        if (socketRef.current) {
            socketRef.current.removeAllListeners();
            socketRef.current.disconnect();
            socketRef.current = null;
        }
    };

    // Start Compression
   const handleCompress = async () => {
    if (!file) return;

    setError("");
    setResult(null);
    setProgress(0);
    setStatus("processing");

    try {
        // Connect Socket.IO
        const socket = io(API.defaults.baseURL, {
            autoConnect: false
        });

        socketRef.current = socket;

        await new Promise((resolve, reject) => {
            socket.once("connect", resolve);
            socket.once("connect_error", reject);

            socket.connect();
        });

        const socketId = socket.id;

        // Listen for compression events
        socket.on("compression-start", () => {
            setProgress(0);
        });

        socket.on("compression-progress", (data) => {
            setProgress(data.percent);
        });

        socket.on("compression-complete", () => {
            setProgress(100);
        });

        socket.on("compression-error", (data) => {
            setError(data.message || "Compression failed.");
            setStatus("error");
            cleanupSocket();
        });

        socket.on("compression-cancelled", () => {
            setStatus("idle");
            setProgress(0);
            cleanupSocket();
        });

        // Prepare FormData
        const formData = new FormData();

        formData.append("video", file);
        formData.append("quality", quality);
        formData.append("socketId", socketId);

        // Send video using Axios
        const response = await API.post(
            "/api/videos/compress",
            formData,
            {
                timeout: 0
            }
        );

        const data = response.data;

        if (!data.success) {
            throw new Error(
                data.message || "Video compression failed."
            );
        }

        // Save compression result
        setResult({
            ...data,
            downloadUrl: data.downloadUrl.startsWith("http")
                ? data.downloadUrl
                : `${API.defaults.baseURL}${data.downloadUrl}`
        });

        setProgress(100);
        setStatus("completed");

        cleanupSocket();

    } catch (err) {
        console.error("Compression Error:", err);

        setError(
            err.response?.data?.message ||
            err.message ||
            "Something went wrong."
        );

        setStatus("error");

        cleanupSocket();
    }
};

    // Cancel Compression
   const handleCancel = async () => {
    const socket = socketRef.current;

    if (!socket?.id) return;

    try {
        const response = await API.post("/api/videos/cancel", {
            socketId: socket.id
        });

        const data = response.data;

        if (!data.success) {
            throw new Error(
                data.message || "Unable to cancel compression."
            );
        }

        setStatus("idle");
        setProgress(0);
        setResult(null);

        cleanupSocket();

    } catch (err) {
        console.error("Cancel Error:", err);

        setError(
            err.response?.data?.message ||
            err.message ||
            "Unable to cancel compression."
        );
    }
};

    // Remove File
    const removeFile = () => {
        if (status === "processing") return;

        cleanupSocket();

        setFile(null);
        setQuality("medium");
        setError("");
        setProgress(0);
        setResult(null);
        setMetadata(null);
        setStatus("idle");

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    // Reset for another video
    const handleNewVideo = () => {
        setFile(null);
        setQuality("medium");
        setProgress(0);
        setResult(null);
        setError("");
        setMetadata(null);
        setStatus("idle");

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    return (
        <>
            <section className="hero-section" id="home">
                <div className="hero-container">

                    <div className="hero-badge">
                        <span className="badge-dot"></span>
                        Free Online Video Compressor
                    </div>

                    <h1>
                        Compress Your Videos.
                        <br />
                        <span>Keep The Quality.</span>
                    </h1>

                    <p className="hero-description">
                        Reduce video file sizes without sacrificing
                        visual quality. Simple, fast and completely free.
                    </p>

                    {/* Upload Section */}

                    {status !== "processing" && (
                        <>
                            <div
                                className={`upload-card ${
                                    isDragging ? "dragging" : ""
                                }`}
                                onDragOver={(e) => {
                                    e.preventDefault();
                                    setIsDragging(true);
                                }}
                                onDragLeave={() => setIsDragging(false)}
                                onDrop={(e) => {
                                    e.preventDefault();
                                    setIsDragging(false);
                                    handleFile(e.dataTransfer.files[0]);
                                }}
                            >
                                {!file ? (
                                    <>
                                        <div className="upload-icon-wrapper">
                                            <svg
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="1.6"
                                            >
                                                <path d="M12 16V4" />
                                                <path d="M7 9l5-5 5 5" />
                                                <path d="M20 16v3a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-3" />
                                            </svg>
                                        </div>

                                        <h2>Upload your video</h2>

                                        <p className="upload-description">
                                            Drag and drop your video here or browse files.
                                        </p>

                                        <button
                                            type="button"
                                            className="choose-file-btn"
                                            onClick={() =>
                                                fileInputRef.current.click()
                                            }
                                        >
                                            + Choose Video
                                        </button>

                                        <input
                                            type="file"
                                            ref={fileInputRef}
                                            accept=".mp4,.mov,.avi,.mkv,.webm"
                                            hidden
                                            onChange={(e) =>
                                                handleFile(e.target.files[0])
                                            }
                                        />

                                        <div className="upload-limits">
                                            <span>MP4</span>
                                            <span>MOV</span>
                                            <span>AVI</span>
                                            <span>MKV</span>
                                            <span>WEBM</span>
                                        </div>

                                        <p className="upload-size">
                                            Maximum file size: 500 MB
                                        </p>
                                    </>
                                ) : (
                                    <div className="selected-file-card">
                                        <div className="video-file-icon">
                                            ▶
                                        </div>

                                        <div className="selected-file-info">
                                            <h3>{file.name}</h3>

                                            <p>
                                                {formatSize(file.size)} · Video selected
                                            </p>

                                            {metadata && (
                                                <p>
                                                    {Number(metadata.duration).toFixed(1)} sec ·
                                                    {metadata.resolution} ·
                                                    {metadata.codec}
                                                </p>
                                            )}
                                        </div>

                                        <button
                                            type="button"
                                            className="remove-file-btn"
                                            onClick={removeFile}
                                        >
                                            ✕
                                        </button>
                                    </div>
                                )}

                                {error && (
                                    <p className="upload-error">
                                        {error}
                                    </p>
                                )}
                            </div>

                            {/* Quality Selection */}

                            {file && status !== "completed" && (
                                <div className="quality-section">

                                    <div className="quality-heading">
                                        <h2>Choose Compression Quality</h2>
                                        <p>
                                            Select the quality that suits your needs.
                                        </p>
                                    </div>

                                    <div className="quality-options">
                                        {qualities.map((item) => (
                                            <button
                                                type="button"
                                                key={item.id}
                                                className={`quality-card ${
                                                    quality === item.id
                                                        ? "active"
                                                        : ""
                                                }`}
                                                onClick={() =>
                                                    setQuality(item.id)
                                                }
                                            >
                                                <span className="quality-icon">
                                                    {item.icon}
                                                </span>

                                                <h3>{item.title}</h3>

                                                <p>{item.description}</p>

                                                <span className="quality-speed">
                                                    {item.speed}
                                                </span>

                                                {quality === item.id && (
                                                    <span className="quality-check">
                                                        ✓
                                                    </span>
                                                )}
                                            </button>
                                        ))}
                                    </div>

                                    <button
                                        type="button"
                                        className="compress-btn"
                                        onClick={handleCompress}
                                    >
                                        Compress Video →
                                    </button>

                                </div>
                            )}
                        </>
                    )}

                    {/* Compression Progress */}

                    {status === "processing" && (
                        <Progress
                            fileName={file.name}
                            fileSize={formatSize(file.size)}
                            quality={quality}
                            progress={progress}
                            onCancel={handleCancel}
                        />
                    )}

                    {/* Compression Error */}

                    {status === "error" && (
                        <div className="compression-error">
                            <p>⚠️ {error}</p>

                            <button
                                type="button"
                                onClick={() => {
                                    setError("");
                                    setStatus("idle");
                                }}
                            >
                                Try Again
                            </button>
                        </div>
                    )}

                    {/* Compression Result */}

                    {status === "completed" && result && (
                        <div className="compression-result">

                            <div className="result-success-icon">
                                ✓
                            </div>

                            <h2>Compression Completed!</h2>

                            <p className="result-description">
                                Your video has been successfully compressed.
                            </p>

                            <div className="result-stats">

                                <div className="result-stat">
                                    <span>Original Size</span>
                                    <strong>
                                        {Number(
                                            result.statistics.originalSizeMB
                                        ).toFixed(2)} MB
                                    </strong>
                                </div>

                                <div className="result-stat">
                                    <span>Compressed Size</span>
                                    <strong>
                                        {Number(
                                            result.statistics.compressedSizeMB
                                        ).toFixed(2)} MB
                                    </strong>
                                </div>

                                <div className="result-stat saved">
                                    <span>Space Saved</span>
                                    <strong>
                                        {Number(
                                            result.statistics.savedPercentage
                                        ).toFixed(2)}%
                                    </strong>
                                </div>

                            </div>

                            <a
                                href={result.downloadUrl}
                                className="download-video-btn"
                                download
                            >
                                ↓ Download Compressed Video
                            </a>

                            <button
                                type="button"
                                className="new-video-btn"
                                onClick={handleNewVideo}
                            >
                                Compress Another Video
                            </button>

                        </div>
                    )}

                    <div className="hero-trust">
                        <span>✓ No registration required</span>
                        <span>✓ Easy to use</span>
                        <span>✓ Free to compress</span>
                    </div>

                </div>
            </section>

            {/* Features */}

            <section className="features-section" id="features">

                <div className="section-heading">
                    <span>WHY COMPRESSIFY?</span>

                    <h2>Everything you need, nothing you don't.</h2>

                    <p>
                        Simple video compression without unnecessary complexity.
                    </p>
                </div>

                <div className="features-grid">

                    <div className="feature-card">
                        <div className="feature-icon purple">⚡</div>
                        <h3>Fast Compression</h3>
                        <p>
                            Compress your videos quickly with optimized processing.
                        </p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon green">✦</div>
                        <h3>Quality Control</h3>
                        <p>
                            Choose the compression quality that works for you.
                        </p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon orange">⬇</div>
                        <h3>Easy Download</h3>
                        <p>
                            Download your compressed video with just one click.
                        </p>
                    </div>

                </div>

            </section>
        </>
    );
}

export default Upload;