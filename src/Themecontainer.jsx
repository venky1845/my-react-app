import { useState, useEffect } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700&family=Nunito:wght@400;500;600&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  .wrapper {
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    font-family: 'Nunito', sans-serif;
    transition: background 0.5s ease;
    padding: 20px;
  }

  .wrapper.light {
    background: linear-gradient(135deg, #fce4ec 0%, #e8eaf6 50%, #e0f7fa 100%);
  }
  .wrapper.dark {
    background: linear-gradient(135deg, #0f0c29, #302b63, #24243e);
  }

  .card {
    width: 340px;
    border-radius: 24px;
    overflow: hidden;
    transition: background 0.5s ease, box-shadow 0.5s ease;
    animation: floatIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) both;
  }
  .card.light {
    background: rgba(255,255,255,0.85);
    backdrop-filter: blur(12px);
    box-shadow: 0 20px 60px rgba(100,80,200,0.15), 0 2px 8px rgba(0,0,0,0.06);
  }
  .card.dark {
    background: rgba(30,25,60,0.85);
    backdrop-filter: blur(12px);
    box-shadow: 0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.06);
  }

  @keyframes floatIn {
    from { opacity: 0; transform: translateY(30px) scale(0.95); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }

  .card-header {
    padding: 24px 24px 16px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .card-title {
    font-family: 'Sora', sans-serif;
    font-size: 18px;
    font-weight: 700;
    transition: color 0.4s;
  }
  .card-title.light { color: #2d1b69; }
  .card-title.dark  { color: #e8e0ff; }

  .badge {
    font-size: 11px;
    font-weight: 600;
    padding: 4px 10px;
    border-radius: 20px;
    letter-spacing: 0.5px;
    transition: all 0.4s;
  }
  .badge.light { background: #ede7f6; color: #5e35b1; }
  .badge.dark  { background: rgba(255,255,255,0.1); color: #b39ddb; }

  .toggle-btn {
    margin: 0 24px 16px;
    width: calc(100% - 48px);
    padding: 12px;
    border: none;
    border-radius: 14px;
    font-family: 'Sora', sans-serif;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    transition: all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
    position: relative;
    overflow: hidden;
  }
  .toggle-btn::after {
    content: '';
    position: absolute;
    inset: 0;
    background: rgba(255,255,255,0.15);
    opacity: 0;
    transition: opacity 0.2s;
  }
  .toggle-btn:hover::after { opacity: 1; }
  .toggle-btn:active { transform: scale(0.97); }
  .toggle-btn.light {
    background: linear-gradient(135deg, #7c4dff, #e040fb);
    color: white;
    box-shadow: 0 4px 20px rgba(124,77,255,0.4);
  }
  .toggle-btn.dark {
    background: linear-gradient(135deg, #ffd740, #ff6d00);
    color: #1a1a2e;
    box-shadow: 0 4px 20px rgba(255,215,64,0.35);
  }

  .toggle-icon {
    font-size: 18px;
    transition: transform 0.5s ease;
    display: inline-block;
  }
  .toggle-icon.spin { animation: spin360 0.5s ease; }
  @keyframes spin360 {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }

  .img-container {
    margin: 0 24px;
    border-radius: 16px;
    overflow: hidden;
    position: relative;
    box-shadow: 0 8px 30px rgba(0,0,0,0.2);
  }
  .img-container img {
    width: 100%;
    display: block;
    transition: transform 0.4s ease;
  }
  .img-container:hover img { transform: scale(1.04); }

  .img-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, rgba(0,0,0,0.35) 0%, transparent 60%);
    pointer-events: none;
  }

  .card-footer {
    padding: 16px 24px 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .like-area {
    display: flex;
    align-items: center;
    gap: 10px;
    cursor: pointer;
    user-select: none;
    padding: 10px 16px;
    border-radius: 50px;
    transition: all 0.3s ease;
  }
  .like-area.light:hover { background: rgba(0,0,0,0.05); }
  .like-area.dark:hover  { background: rgba(255,255,255,0.07); }

  .heart-wrap {
    position: relative;
    width: 32px;
    height: 32px;
  }

  .heart-svg {
    transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
    display: block;
  }
  .heart-svg.beat { animation: heartBeat 0.4s cubic-bezier(0.34, 1.56, 0.64, 1); }

  @keyframes heartBeat {
    0%   { transform: scale(1); }
    40%  { transform: scale(1.45); }
    100% { transform: scale(1); }
  }

  .burst {
    position: absolute;
    top: 50%; left: 50%;
    width: 0; height: 0;
    pointer-events: none;
  }
  .burst-dot {
    position: absolute;
    width: 6px; height: 6px;
    border-radius: 50%;
    background: #ff4081;
    transform-origin: 0 0;
    animation: burstOut 0.45s ease forwards;
  }
  @keyframes burstOut {
    0%   { transform: translate(-50%,-50%) scale(0); opacity: 1; }
    100% { transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) scale(1); opacity: 0; }
  }

  .like-count {
    font-family: 'Sora', sans-serif;
    font-size: 20px;
    font-weight: 700;
    transition: color 0.4s, transform 0.3s;
  }
  .like-count.light { color: #2d1b69; }
  .like-count.dark  { color: #e8e0ff; }
  .like-count.pop { animation: countPop 0.35s cubic-bezier(0.34, 1.56, 0.64, 1); }
  @keyframes countPop {
    0%   { transform: scale(1); }
    50%  { transform: scale(1.5); }
    100% { transform: scale(1); }
  }

  .like-label {
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.5px;
    transition: color 0.4s;
  }
  .like-label.light { color: #9575cd; }
  .like-label.dark  { color: #7e57c2; }

  .hint {
    font-size: 12px;
    transition: color 0.4s;
  }
  .hint.light { color: #bdbdbd; }
  .hint.dark  { color: #555580; }
`;

const BURST_DOTS = [0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
  const rad = (angle * Math.PI) / 180;
  const dist = 18;
  return { id: i, dx: Math.cos(rad) * dist, dy: Math.sin(rad) * dist };
});

export default function ThemeContainer() {
  const [isDark, setDark] = useState(false);
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState(0);
  const [heartAnim, setHeartAnim] = useState(false);
  const [countAnim, setCountAnim] = useState(false);
  const [showBurst, setShowBurst] = useState(false);
  const [spinIcon, setSpinIcon] = useState(false);

  const theme = isDark ? "dark" : "light";

  const handleToggle = () => {
    setSpinIcon(true);
    setDark(d => !d);
    setTimeout(() => setSpinIcon(false), 500);
  };

  const handleLike = () => {
    if (liked) return;
    setLiked(true);
    setCount(c => c + 1);
    setHeartAnim(true);
    setCountAnim(true);
    setShowBurst(true);
    setTimeout(() => setHeartAnim(false), 400);
    setTimeout(() => setCountAnim(false), 400);
    setTimeout(() => setShowBurst(false), 500);
  };

  return (
    <>
      <style>{styles}</style>
      <div className={`wrapper ${theme}`}>
        <div className={`card ${theme}`}>

          {/* Header */}
          <div className="card-header">
            <h2 className={`card-title ${theme}`}>✨ My Card</h2>
            <span className={`badge ${theme}`}>{isDark ? "🌙 Dark" : "☀️ Light"}</span>
          </div>

          {/* Toggle Button */}
          <button className={`toggle-btn ${theme}`} onClick={handleToggle}>
            <span className={`toggle-icon ${spinIcon ? "spin" : ""}`}>
              {isDark ? "☀️" : "🌙"}
            </span>
            Switch to {isDark ? "Light" : "Dark"} Mode
          </button>

          {/* Image */}
          <div className="img-container">
            <img src="https://picsum.photos/seed/beautiful/600/360" alt="Beautiful scenery" />
            <div className="img-overlay" />
          </div>

          {/* Footer: Like */}
          <div className="card-footer">
            <div className={`like-area ${theme}`} onClick={handleLike}>
              <div className="heart-wrap">
                <svg
                  className={`heart-svg ${heartAnim ? "beat" : ""}`}
                  xmlns="http://www.w3.org/2000/svg"
                  width="32" height="32" viewBox="0 0 24 24"
                >
                  <path
                    fill={liked ? "#ff1744" : (isDark ? "#555580" : "#d1c4e9")}
                    stroke={liked ? "#ff1744" : (isDark ? "#7c6fa0" : "#9575cd")}
                    strokeWidth="1.5"
                    style={{ transition: "fill 0.3s, stroke 0.3s" }}
                    d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5
                       2 6 4 4 6.5 4c1.74 0 3.41 1.01
                       4.22 2.09C11.09 5.01 12.76 4
                       14.5 4 17 4 19 6 19 8.5c0
                       3.78-3.4 6.86-8.55 11.54L12 21.35z"
                  />
                </svg>

                {showBurst && (
                  <div className="burst">
                    {BURST_DOTS.map(dot => (
                      <div
                        key={dot.id}
                        className="burst-dot"
                        style={{ "--dx": `${dot.dx}px`, "--dy": `${dot.dy}px` }}
                      />
                    ))}
                  </div>
                )}
              </div>

              <span className={`like-count ${theme} ${countAnim ? "pop" : ""}`}>
                {count}
              </span>

              <span className={`like-label ${theme}`}>
                {liked ? "LIKED!" : "LIKE"}
              </span>
            </div>

            <span className={`hint ${theme}`}>
              {liked ? "Thanks! 💜" : "Tap to like"}
            </span>
          </div>

        </div>
      </div>
    </>
  );
}