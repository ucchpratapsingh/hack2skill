import { useState } from "react";

export default function SmartReply({ replies }) {

  const [style, setStyle] = useState("professional");

  const reply = replies?.[style] || "";

  const copyReply = () => {
    navigator.clipboard.writeText(reply);
  };

  return (
    <div className="card">

      <div className="section-heading">
        <h3>🤖 Smart Reply</h3>
        <span>AI Generated</span>
      </div>

      <div className="reply-tabs">

        <button
          onClick={() => setStyle("professional")}
          className={style === "professional" ? "active" : ""}
        >
          Professional
        </button>

        <button
          onClick={() => setStyle("friendly")}
          className={style === "friendly" ? "active" : ""}
        >
          Friendly
        </button>

        <button
          onClick={() => setStyle("concise")}
          className={style === "concise" ? "active" : ""}
        >
          Concise
        </button>

      </div>

      <div className="reply-box">
        {reply}
      </div>

      <button
        className="primary-btn"
        onClick={copyReply}
      >
        📋 Copy Reply
      </button>

    </div>
  );
}