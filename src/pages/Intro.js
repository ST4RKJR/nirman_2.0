import { React, useState, useEffect } from "react";
import "../css/intro.css";
import "../components/cursor";
import "../css/backgroundVideo.css";
const Intro = () => {
  const [state, setState] = useState(true);
  useEffect(() => {
    const handleClick = () => {
      if (state) setState(false);
    };
    window.addEventListener("click", handleClick);
    return () => {
      window.removeEventListener("click", handleClick);
    };
  }, [state]);

  return (
    <div
      className="main"
      style={{ background: "none", position: "relative", minHeight: "100vh" }}
    >
      <div className="video-background"></div>
      {state ? (
        <div
          className="entry overlay-content"
          style={{ background: "transparent", position: "relative", zIndex: 1 }}
        >
          <video autoPlay loop muted playsInline className="video">
            <source src="/Movie/video.mp4" type="video/mp4" />
          </video>
          <div className="logo">
            <h1 className="cursor-target m-text M-text">M</h1>
            <h1 className="cursor-target m-text A-text">A</h1>
            <h1 className="cursor-target m-text R-text">R</h1>
            <h1 className="cursor-target m-text V-text">V</h1>
            <h1 className="cursor-target m-text E-text">E</h1>
            <h1 className="cursor-target m-text L-text">L</h1>
          </div>
          <h2
            className="info"
            onClick={() => {
              if (state) setState(false);
            }}
          >
            Click to Continue
          </h2>
        </div>
      ) : (
        <div
          className="exit overlay-content"
          style={{ background: "transparent", position: "relative", zIndex: 1 }}
        >
          <h1 className="cursor-target m-text M-text">M</h1>
          <h1 className="cursor-target m-text A-text">A</h1>
          <h1 className="cursor-target m-text R-text">R</h1>
          <h1 className="cursor-target m-text V-text">V</h1>
          <h1 className="cursor-target m-text E-text">E</h1>
          <h1 className="cursor-target m-text L-text">L</h1>
        </div>
      )}
    </div>
  );
};

export default Intro;
