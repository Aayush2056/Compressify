import "./QualitySelector.css";

function QualitySelector({ quality, setQuality, onCompress, disabled }) {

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

    return (
        <section className="quality-section">

            <div className="quality-heading">
                <h2>Choose Compression Quality</h2>
                <p>Select the quality that suits your needs.</p>
            </div>

            <div className="quality-options">
                {qualities.map((item) => (
                    <button
                        type="button"
                        key={item.id}
                        className={`quality-card ${
                            quality === item.id ? "active" : ""
                        }`}
                        onClick={() => setQuality(item.id)}
                        disabled={disabled}
                    >
                        <span className="quality-icon">{item.icon}</span>

                        <h3>{item.title}</h3>
                        <p>{item.description}</p>

                        <span className="quality-speed">
                            {item.speed}
                        </span>

                        {quality === item.id && (
                            <span className="quality-check">✓</span>
                        )}
                    </button>
                ))}
            </div>

            <div className="compress-action">
                <button
                    type="button"
                    className="compress-btn"
                    onClick={onCompress}
                    disabled={disabled}
                >
                    Compress Video <span>→</span>
                </button>
            </div>

        </section>
    );
}

export default QualitySelector;