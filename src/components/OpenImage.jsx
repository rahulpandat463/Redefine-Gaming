import React, { useRef, useState, useEffect } from 'react';
import './OpenImage.css';

function OpenImage() {
  const containerRef = useRef(null);
  const [radius, setRadius] = useState(10);

  useEffect(() => {
    const container = containerRef.current;

    const handleScroll = () => {
      const scrollTop = container.scrollTop;
      const scrollHeight = container.scrollHeight - container.clientHeight;
      const scrollPercent = scrollTop / scrollHeight;

      const newRadius = 10 + scrollPercent * 90;
      setRadius(newRadius);
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="image-scroll-wrapper" ref={containerRef}>
      <div className="image-container">
        <img src="images/about.webp" alt="Reveal" />
        <div
          className="mask-overlay"
          style={{
            background:` radial-gradient(ellipse at center, transparent ${radius}%, black ${radius + 1}%)`
          }}
        />
      </div>
      {/* Padding to allow scroll inside the image container */}
      {/* <div className="spacer" /> */}
    </div>
  );
}

export default OpenImage;