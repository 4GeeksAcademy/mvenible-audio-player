import React from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCaretSquareRight,
  faCaretSquareLeft,
  faPause,
  faCirclePlay,
  faRepeat,
  faShuffle,
  faRedoAlt,
} from "@fortawesome/free-solid-svg-icons";
import { REPEAT_MODES } from '../constants/repeatModes';

const PlayerControls = ({ 
  isPlaying, 
  repeatMode, 
  onPlayPause, 
  onPrevious, 
  onNext, 
  onToggleRepeat 
}) => {
  const getRepeatIcon = () => {
    switch (repeatMode) {
      case REPEAT_MODES.ONE:
        return faRedoAlt;
      case REPEAT_MODES.SHUFFLE:
        return faShuffle;
      case REPEAT_MODES.ALL:
        return faRepeat;
      case REPEAT_MODES.OFF:
      default:
        return faRepeat;
    }
  };

  const isRepeatActive = repeatMode !== REPEAT_MODES.OFF;

  return (
    <div className="player-controls">
      <FontAwesomeIcon
        icon={faCaretSquareLeft}
        className="control-icon"
        onClick={onPrevious}
        title="Previous Song"
      />

      <FontAwesomeIcon
        icon={isPlaying ? faPause : faCirclePlay}
        className="control-icon play-pause-icon"
        onClick={onPlayPause}
        title={isPlaying ? "Pause" : "Play"}
      />

      <FontAwesomeIcon
        icon={faCaretSquareRight}
        className="control-icon"
        onClick={onNext}
        title="Next Song"
      />

      <FontAwesomeIcon
        icon={getRepeatIcon()}
        className={`control-icon repeat-icon ${
          isRepeatActive ? "active" : ""
        }`}
        onClick={onToggleRepeat}
        title={`Repeat mode: ${repeatMode}`}
        style={{ marginLeft: "1rem" }}
      />
    </div>
  );
};

export default PlayerControls;
