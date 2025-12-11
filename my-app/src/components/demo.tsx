import React from "react";
import "../style/content.css"

const Cube: React.FC = () => {
    return (
        <div style={{ marginLeft: "300px " }}>
            <figure className="scene">

                <div className="cube">
                    <div className="cube-face front" style={{
                        background: "linear-gradient(135deg, #ff4e50, #f9d423)"
                    }}>
                        🔥
                    </div>

                    <div className="cube-face back" style={{
                        background: "linear-gradient(135deg, #24c6dc, #514a9d)"
                    }}>
                        🌙
                    </div>

                    <div className="cube-face left" style={{
                        background: "linear-gradient(135deg, #ff6a88, #ff99ac)"
                    }}>
                        🎨
                    </div>

                    <div className="cube-face right" style={{
                        background: "linear-gradient(135deg, #00c6ff, #0072ff)"
                    }}>
                        ⚡
                    </div>

                    <div className="cube-face top" style={{
                        background: "linear-gradient(135deg, #43e97b, #38f9d7)"
                    }}>
                        🌈
                    </div>

                    <div className="cube-face bottom" style={{
                        background: "linear-gradient(135deg, #fa709a, #fee140)"
                    }}>
                        💎
                    </div>

                    <p style={{ color: "blue" }}>Content</p>

                </div>

            </figure>
        </div>
    );
};

export default Cube;
