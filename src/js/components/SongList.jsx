import React from 'react';

const SongList = ({ songs, currentSongIndex, isPlaying, onSongSelect }) => {
  return (
    <ol className="list-group list-group-numbered">
      {songs.map((song, index) => (
        <li
          key={song.id}
          className={`list-group-item ${
            index === currentSongIndex ? "active" : ""
          }`}
          onClick={() => onSongSelect(index)}
        >
          <div className="song-info">
            <span className="song-name">{song.name}</span>
            {song.author && (
              <small className="song-author">by {song.author}</small>
            )}
          </div>
          {index === currentSongIndex && isPlaying && (
            <div className="playing-indicator">
              <span className="playing-text">♪ Playing</span>
            </div>
          )}
        </li>
      ))}
    </ol>
  );
};

export default SongList;