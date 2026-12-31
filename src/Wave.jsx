function Wave({ className }) {
  return (
    <div className={`wave ${className}`} aria-hidden="true">
      <div className="wave-drift">
        <div className="wave-body" />
        <svg className="wave-line" viewBox="0 0 2400 100" preserveAspectRatio="none">
          <path d="M0 50C200 10 400 10 600 50S1000 90 1200 50 1600 10 1800 50 2200 90 2400 50" />
        </svg>
      </div>
    </div>
  );
}

export default Wave;
