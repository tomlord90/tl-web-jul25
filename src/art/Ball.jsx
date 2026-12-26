import spray from '../assets/spray.png';

export default function Ball() {
  return (
    <svg className="ball" viewBox="0 0 100 100" aria-hidden="true">
      <path className="c" d="M95.7 49.8L93.5 64L82.4 81.5L63.8 93.3L49.9 94.8L29.3 89.6L16.9 82.4L8.4 70.8L4.3 50.4L8.7 29.1L17 17.8L35.8 6.7L49.9 4.7L71.2 9.8L83 18.5L91.1 29.4Z"/>
      <image href={spray} x="-8" y="0" width="116" height="116" transform="rotate(-128 50 50)" clipPath="url(#pc)"/>
      <clipPath id="pc">
        <circle cx="50" cy="50" r="45"/>
      </clipPath>
    </svg>
  );
}
