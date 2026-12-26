import Image from 'next/image';
import { trainers } from '@/data/content';

export default function Trainers() {
  return (
    <section id="trainers" className="trainers">
      <div className="container">
        <header className="section-head plain" data-reveal>
          <h2>Our Trainers</h2>
          <p>Dedicated to helping you achieve your fitness goals with personalized guidance and motivation.</p>
        </header>
        <ul className="trainer-grid">
          {trainers.map(({ name, role, image, width, height }) => (
            <li key={name} data-reveal>
              <article className="trainer">
                <span className="dashed" />
                <Image src={image} alt={`${name}, ${role}`} width={width} height={height} unoptimized />
                <div className="nameplate"><h3>{name}</h3><p>{role}</p></div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
