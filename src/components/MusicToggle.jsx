export default function MusicToggle({ playing, available, onToggle }) {
  const label = !available ? 'Music unavailable' : playing ? 'Mute music' : 'Play music';
  return (
    <button
      type="button"
      className={`music-btn ${playing ? 'playing' : ''}`}
      onClick={onToggle}
      aria-label={label}
      aria-pressed={playing}
      title={label}
      disabled={!available}
      style={!available ? { opacity: 0.55, cursor: 'default' } : undefined}
    >
      {!available ? (
        <span aria-hidden="true" style={{ fontSize: 12, lineHeight: 1 }}>â™¡</span>
      ) : playing ? (
        <span className="music-bars" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </span>
      ) : (
        <span aria-hidden="true" style={{ fontSize: 13, lineHeight: 1, display: 'block', marginLeft: 2 }}>â™ª</span>
      )}
    </button>
  );
}

