import React,{ useEffect, useRef, useState } from "react";

export default function ImageLightbox({
  images = [],
  initialIndex = 0,
  title = "Image",
  onClose,
}) {
  const [index, setIndex] = useState(initialIndex);
  const [zoom, setZoom] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);

  const dragStart = useRef({ x: 0, y: 0 });
  const positionStart = useRef({ x: 0, y: 0 });

  const currentImage = images[index];

  const resetView = () => {
    setZoom(1);
    setPosition({ x: 0, y: 0 });
  };

  const changeImage = (nextIndex) => {
    setIndex((nextIndex + images.length) % images.length);
    resetView();
  };

  const zoomIn = () => setZoom((value) => Math.min(value + 0.25, 4));
  const zoomOut = () => setZoom((value) => Math.max(value - 0.25, 1));

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") changeImage(index + 1);
      if (event.key === "ArrowLeft") changeImage(index - 1);
      if (event.key === "+" || event.key === "=") zoomIn();
      if (event.key === "-") zoomOut();
      if (event.key === "0") resetView();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [index, images.length, onClose]);

  const handlePointerDown = (event) => {
    if (zoom <= 1) return;

    event.preventDefault();
    setDragging(true);

    dragStart.current = {
      x: event.clientX,
      y: event.clientY,
    };

    positionStart.current = position;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event) => {
    if (!dragging) return;

    setPosition({
      x: positionStart.current.x + event.clientX - dragStart.current.x,
      y: positionStart.current.y + event.clientY - dragStart.current.y,
    });
  };

  const handlePointerUp = () => setDragging(false);

  if (!currentImage) return null;

  return (
    <div
      className="image-lightbox"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="lightbox-topbar">
        <span className="lightbox-title">
          IMAGE VIEWER / {title}
        </span>

        <span className="lightbox-counter">
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(images.length).padStart(2, "0")}
        </span>

        <button
          className="lightbox-close"
          onClick={onClose}
          aria-label="Close image viewer"
        >
          ×
        </button>
      </div>

      <button
        className="lightbox-arrow lightbox-prev"
        onClick={() => changeImage(index - 1)}
        aria-label="Previous image"
        disabled={images.length < 2}
      >
        ‹
      </button>

      <div className="lightbox-stage">
        <img
          src={currentImage}
          alt={`${title} screenshot ${index + 1}`}
          draggable="false"
          onDoubleClick={() => {
            setZoom((value) => (value === 1 ? 2 : 1));
            setPosition({ x: 0, y: 0 });
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{
            transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})`,
            cursor: zoom > 1 ? (dragging ? "grabbing" : "grab") : "zoom-in",
          }}
        />
      </div>

      <button
        className="lightbox-arrow lightbox-next"
        onClick={() => changeImage(index + 1)}
        aria-label="Next image"
        disabled={images.length < 2}
      >
        ›
      </button>

      <div className="lightbox-controls">
        <div className="lightbox-zoom">
          <button onClick={zoomOut} disabled={zoom <= 1}>
            −
          </button>

          <span>{Math.round(zoom * 100)}%</span>

          <button onClick={zoomIn} disabled={zoom >= 4}>
            +
          </button>

          <button className="lightbox-reset" onClick={resetView}>
            RESET
          </button>
        </div>

        <input
          className="lightbox-slider"
          type="range"
          min="0"
          max={images.length - 1}
          value={index}
          onChange={(event) => changeImage(Number(event.target.value))}
          disabled={images.length < 2}
          aria-label="Select image"
        />

        <span className="lightbox-hint">
          DRAG TO MOVE / DOUBLE CLICK TO ZOOM / ESC TO CLOSE
        </span>
      </div>
    </div>
  );
}