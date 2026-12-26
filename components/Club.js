import Image from 'next/image';
import { BsActivity, BsArrowRight } from 'react-icons/bs';
import { FaUserShield } from 'react-icons/fa6';
import ModalButton from './ModalButton';

const photos = [
  ['Rows of exercise bikes', 202, 201], ['Core workout with a weight plate', 172, 170],
  ['Shoulder press on a bench', 200, 200], ['Group squat session', 171, 156],
];

export default function Club() {
  return (
    <section className="club">
      <div className="container">
        <div className="club-panel">
          <div className="club-copy" data-reveal>
            <span className="tag">Premium Fitness Experience</span>
            <h2>Build your best body at <span className="our">our</span> <span className="gradient">fitness club</span></h2>
            <p>Discover a space designed to inspire your best self. From cutting-edge equipment to expert coaching, group classes, and recovery zones — we have everything you need to transform.</p>
            <ModalButton className="btn-ghost" modal={{ title: 'Explore the club', text: 'Modern equipment, expert coaching, group classes and recovery zones, with 24/7 expert support.' }}>
              Explore Now <BsArrowRight aria-hidden="true" />
            </ModalButton>
          </div>
          <div className="collage" data-reveal>
            <svg viewBox="0 0 450 503" preserveAspectRatio="none" aria-hidden="true">
              <path d="M1 1H253V49H447V501H1Z" />
            </svg>
            {photos.map(([alt, w, h], i) => (
              <Image key={alt} className={`shot shot-${i + 1}`} src={`/images/club${i + 1}.webp`} alt={alt} width={w} height={h} unoptimized />
            ))}
            <div className="float-card modern">
              <span><BsActivity aria-hidden="true" /></span>
              <p><strong>Modern</strong>Equipment</p>
            </div>
            <div className="float-card support">
              <span><FaUserShield aria-hidden="true" /></span>
              <p><strong>24/7</strong>Expert Support</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
