import Image from 'next/image';
import CountUp from './CountUp';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="marquee" aria-hidden="true">
        <div>
          {[0, 1].map((i) => <span key={i}>FITNESS <i /> HEALTH <i /> </span>)}
        </div>
      </div>
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">UNLEASH YOUR POTENTIAL</p>
          <h1>Once you start <span className="outline">EXERCISING</span> Never Stop</h1>
          <p className="lead">As soon as you start using our advanced training methodologies, you will see how effective and transformative they are. Start your journey to a healthier you today.</p>
          <dl className="stats">
            <div><dt><CountUp to={500} suffix="+" /></dt><dd>MEMBERS</dd></div>
            <div><dt><CountUp to={50} suffix="+" /></dt><dd>TRAINERS</dd></div>
          </dl>
        </div>
        <div className="hero-art">
          <svg className="hero-arc" viewBox="0 0 340 340" aria-hidden="true"><circle cx="170" cy="170" r="168" /></svg>
          <div className="hex" />
          <div className="shield-ring" />
          <div className="shield" />
          <Image className="hero-woman" src="/images/hero.webp" alt="Athlete leaping mid-stride" width={284} height={528} priority unoptimized />
          <div className="badge">
            <span aria-hidden="true">💪</span>
            <p><strong>100%</strong>Guaranteed</p>
          </div>
        </div>
      </div>
    </section>
  );
}
