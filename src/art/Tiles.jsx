// Azulejos: each blue frame is four curly braces.
export default function Tiles() {
  return (
    <svg className="tiles" aria-hidden="true" width="100%" height="100%">
      <defs>
        <pattern id="az" width="120" height="120" patternUnits="userSpaceOnUse">
          <path className="tb" d="M0 0h120v120H0z"/>
          <g className="tr" transform="translate(60 60)">
            <g transform="rotate(0)">
              <path d="M22 -24C40 -24 30 -7 50 0C30 7 40 24 22 24"/>
            </g>
            <g transform="rotate(90)">
              <path d="M22 -24C40 -24 30 -7 50 0C30 7 40 24 22 24"/>
            </g>
            <g transform="rotate(180)">
              <path d="M22 -24C40 -24 30 -7 50 0C30 7 40 24 22 24"/>
            </g>
            <g transform="rotate(270)">
              <path d="M22 -24C40 -24 30 -7 50 0C30 7 40 24 22 24"/>
            </g>
          </g>
          <path className="to" d="M60 47L73 60L60 73L47 60Z"/>
          <path className="to" transform="translate(0 0) rotate(0)" d="M0 0H25L18 17L0 25Z"/>
          <path className="to" transform="translate(120 0) rotate(90)" d="M0 0H25L18 17L0 25Z"/>
          <path className="to" transform="translate(120 120) rotate(180)" d="M0 0H25L18 17L0 25Z"/>
          <path className="to" transform="translate(0 120) rotate(270)" d="M0 0H25L18 17L0 25Z"/>
          <path className="tg" d="M0 0H120V120H0Z"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#az)"/>
    </svg>
  );
}
