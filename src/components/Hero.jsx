import { useRef } from 'react';
import { Lettering } from '../art/Lettering';
import { PhoneSkyline, Skyline } from '../art/Skyline';
import portraitDark from '../assets/portrait-dark.webp';
import portraitLight from '../assets/portrait-light.webp';
import useDriftingArrow from '../hooks/useDriftingArrow';

function Scene({ className, ref }) {
  return (
    <div className={`scene ${className}`} ref={ref}>
      <Skyline />
      <i className="portrait-shadow" />
      <Lettering word="TOM" className="tom" />
      <Lettering word="LORD" className="lord" />
      <img className="portrait portrait-dark" src={portraitDark} alt="" width="1100" height="1065" />
      <img className="portrait portrait-light" src={portraitLight} alt="" width="1100" height="1065" />
    </div>
  );
}

export default function Hero({ theme }) {
  const hero = useRef(null);
  const arrow = useRef(null);
  const edge = useRef(null);
  const inner = useRef(null);
  useDriftingArrow({ hero, arrow, edge, inner, theme });

  return (
    <section className="hero" id="top" ref={hero}>
      <h1 className="sr-only">Tom Lord</h1>
      <div className="scene-stack" role="img" aria-label="Portrait of Tom Lord">
        <Scene className="out" />
        <div className="edge mover" ref={edge} />
        <div className="arrow mover" ref={arrow}>
          <Scene className="in" ref={inner} />
        </div>
      </div>
      <div className="intro">
        <PhoneSkyline />
        <p className="lead">Software developer</p>
        <p>I build web applications in Java, Kotlin, TypeScript and React.</p>
        <p>Valencia, Spain. Available for work, remote.</p>
        <p className="links">
          <a className="btn" href="#work">See the work</a>
          <a className="plain" href="#contact">Write to me</a>
        </p>
      </div>
    </section>
  );
}
