import { useRef, useState } from "react";
import "./Upload.css";

function Upload() {
    const fileInputRef = useRef(null);
    const [file, setFile] = useState(null);
    const [isDragging, setIsDragging] = useState(false);
    const [error, setError] = useState("");

    const allowedExtensions = ["mp4", "mov", "avi", "mkv", "webm"];

    const handleFile = (selectedFile) => {
        if (!selectedFile) return;

        setError("");

        const extension = selectedFile.name.split(".").pop().toLowerCase();

        if (!allowedExtensions.includes(extension)) {
            setError("Please select a valid video file.");
            return;
        }

        if (selectedFile.size > 500 * 1024 * 1024) {
            setError("File size must be less than 500MB.");
            return;
        }

        setFile(selectedFile);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);

        handleFile(e.dataTransfer.files[0]);
    };

    const removeFile = () => {
        setFile(null);
        setError("");

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    const formatSize = (size) => {
        return (size / (1024 * 1024)).toFixed(2) + " MB";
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

                    <div
                        className={`upload-card ${isDragging ? "dragging" : ""}`}
                        onDragOver={(e) => {
                            e.preventDefault();
                            setIsDragging(true);
                        }}
                        onDragLeave={(e) => {
                            if (!e.currentTarget.contains(e.relatedTarget)) {
                                setIsDragging(false);
                            }
                        }}
                        onDrop={handleDrop}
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
                                    Drag and drop your video here or browse
                                    files from your device.
                                </p>

                                <button
                                    className="choose-file-btn"
                                    onClick={() => fileInputRef.current.click()}
                                >
                                    <svg viewBox="0 0 24 24" fill="none"
                                        stroke="currentColor" strokeWidth="2">
                                        <path d="M12 5v14M5 12h14" />
                                    </svg>
                                    Choose Video
                                </button>

                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    accept=".mp4,.mov,.avi,.mkv,.webm"
                                    hidden
                                    onChange={(e) => handleFile(e.target.files[0])}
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
                                    <svg viewBox="0 0 24 24" fill="none"
                                        stroke="currentColor" strokeWidth="1.7">
                                        <rect x="3" y="4" width="18" height="16" rx="3" />
                                        <path d="m10 9 5 3-5 3z" />
                                    </svg>
                                </div>

                                <div className="selected-file-info">
                                    <h3>{file.name}</h3>
                                    <p>{formatSize(file.size)} · Video selected</p>
                                </div>

                                <button
                                    className="remove-file-btn"
                                    onClick={removeFile}
                                    aria-label="Remove selected video"
                                >
                                    ✕
                                </button>

                            </div>
                        )}

                        {error && (
                            <p className="upload-error">{error}</p>
                        )}

                    </div>

                    <div className="hero-trust">
                        <span>✓ No registration required</span>
                        <span>✓ Easy to use</span>
                        <span>✓ Free to compress</span>
                    </div>

                </div>

            </section>

            <section className="features-section" id="features">

                <div className="section-heading">
                    <span>WHY COMPRESSIFY?</span>
                    <h2>Everything you need, nothing you don't.</h2>
                    <p>Simple video compression without unnecessary complexity.</p>
                </div>

                <div className="features-grid">

                    <div className="feature-card">
                        <div className="feature-icon purple">⚡</div>
                        <h3>Fast Compression</h3>
                        <p>Compress your videos quickly with optimized processing.</p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon green">✦</div>
                        <h3>Quality Control</h3>
                        <p>Choose the compression quality that works for you.</p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon orange">⬇</div>
                        <h3>Easy Download</h3>
                        <p>Download your compressed video with just one click.</p>
                    </div>

                </div>

            </section>
        </>
    );
}

export default Upload;