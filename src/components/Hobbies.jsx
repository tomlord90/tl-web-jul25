import { useEffect, useRef, useState } from 'react';
import Clock from '../art/Clock';
import { Heading } from '../art/Lettering';

export default function Hobbies() {
  const clock = useRef(null);
  const [waiting, setWaiting] = useState(true);

  // The hands swing into place the first time the clock is seen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setWaiting(false);
        observer.disconnect();
      },
      { threshold: 0.4 },
    );
    observer.observe(clock.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="panel hobbies overlap" id="hobbies">
      <Heading lines={['OFF THE', 'CLOCK']}>Off the clock</Heading>
      <Clock svgRef={clock} waiting={waiting} />
      <p>Padel, guitar, music production, photography, chess, football, cooking, reading.</p>
    </section>
  );
}
