import React from 'react';

const CurrentSongInfo = ({ currentSong }) => {
  if (!currentSong) return null;

  return (
    <div className="player-info">
      <div className="current-song">
        <span className="current-song-name">{currentSong.name}</span>
        {currentSong.author && (
          <span className="current-song-author">by {currentSong.author}</span>
        )}
      </div>
    </div>
  );
};

export default CurrentSongInfo;