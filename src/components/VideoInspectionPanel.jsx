import { useRef } from 'react';
import './VideoInspectionPanel.css';

export default function VideoInspectionPanel({
  videoUrl,
  allVideosComplete,
  videoCount,
  currentVideoIndex,
  onPrevious,
  onNext,
  onNothingHappenedClick,
  onNotSureClick,
  onTechIssuesClick,
  nothingHappenedDisabled,
}) {
  const videoRef = useRef(null);
  const canGoPrevious = videoCount > 0 && currentVideoIndex > 0;
  const canGoNext = videoCount > 0 && currentVideoIndex < videoCount - 1;

  const setVideoRef = (el) => {
    videoRef.current = el;
    if (!el || !videoUrl) return;
    const play = () => el.play().catch(() => {});
    if (el.readyState >= 2) play();
    else el.addEventListener('loadeddata', play, { once: true });
  };

  return (
    <div className="video-inspection-panel">
      <h1 className="video-title">Video Inspection</h1>
      <div className="video-placeholder">
        {videoUrl ? (
          <video
            ref={setVideoRef}
            src={videoUrl}
            controls
            className="video-player"
            playsInline
            loop
            key={videoUrl}
          />
        ) : allVideosComplete && videoCount > 0 ? (
          <span className="video-placeholder-text video-complete-text">All videos completed</span>
        ) : (
          <span className="video-placeholder-text">Video feed</span>
        )}
      </div>
      {videoUrl && (
        <div className="video-action-buttons-wrap">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => onNothingHappenedClick?.()}
            disabled={nothingHappenedDisabled}
          >
            Nothing happened
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => onNotSureClick?.()}
          >
            Not sure
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => onTechIssuesClick?.()}
          >
            Report video issue
          </button>
        </div>
      )}
      {videoCount > 0 && (
        <div className="video-nav">
          <button
            type="button"
            className="video-nav-btn"
            onClick={() => onPrevious?.()}
            disabled={!canGoPrevious}
            aria-label="Previous video"
          >
            ← Previous
          </button>
          <span className="video-nav-label" aria-live="polite">
            {allVideosComplete
              ? `Video ${videoCount} of ${videoCount}`
              : `Video ${currentVideoIndex + 1} of ${videoCount}`}
          </span>
          <button
            type="button"
            className="video-nav-btn"
            onClick={() => onNext?.()}
            disabled={!canGoNext}
            aria-label="Next video"
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
}
