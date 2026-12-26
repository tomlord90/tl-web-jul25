export default function Navbar({ theme, toggleTheme }) {
  return (
    <header className="nav">
      <nav aria-label="Main">
        <a className="home" href="#top">Tom Lord</a>
        <a href="#work">Work</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
        <button
          className="theme-switch"
          type="button"
          role="switch"
          aria-checked={theme === 'dark'}
          aria-label="Dark theme"
          onClick={toggleTheme}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path className="a" d="M2 3L22 2L2 22Z" />
            <path className="b" d="M22 2L21 22L2 22Z" />
          </svg>
        </button>
      </nav>
    </header>
  );
}
