import "./Progress.css";

function Progress({
    fileName,
    fileSize,
    quality,
    progress,
    onCancel
}) {
    const getQualityLabel = () => {
        const labels = {
            low: "Low",
            medium: "Medium",
            high: "High"
        };

        return labels[quality] || quality;
    };

    return (
        <section className="compression-section">

            <div className="compression-card">

                {/* Header */}
                <div className="processing-icon">
                    <div className="processing-spinner"></div>
                </div>

                <h2>Compressing Your Video</h2>

                <p className="processing-description">
                    Please wait while we optimize your video.
                    Don't close this page.
                </p>

                {/* File Information */}
                <div className="processing-file">

                    <div className="processing-file-icon">
                        ▶
                    </div>

                    <div className="processing-file-info">
                        <h3 title={fileName}>{fileName}</h3>
                        <p>{fileSize} · {getQualityLabel()} Quality</p>
                    </div>

                    <span className="processing-status">
                        Processing
                    </span>

                </div>

                {/* Progress */}
                <div className="progress-header">
                    <span>Compression Progress</span>
                    <strong>{Math.round(progress)}%</strong>
                </div>

                <div
                    className="progress-track"
                    role="progressbar"
                    aria-valuenow={Math.round(progress)}
                    aria-valuemin="0"
                    aria-valuemax="100"
                >
                    <div
                        className="progress-fill"
                        style={{
                            width: `${Math.min(100, Math.max(0, progress))}%`
                        }}
                    ></div>
                </div>

                <p className="progress-message">
                    {progress < 100
                        ? "Compressify is working on your video..."
                        : "Finalizing your compressed video..."
                    }
                </p>

                {/* Cancel Button */}
                <button
                    type="button"
                    className="cancel-compression-btn"
                    onClick={onCancel}
                >
                    Cancel Compression
                </button>

                <p className="processing-note">
                    ⚡ Keep this tab open until compression is complete.
                </p>

            </div>

        </section>
    );
}

export default Progress;