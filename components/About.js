import Image from 'next/image';
import { FaThumbsUp } from 'react-icons/fa6';
import { BsGraphUpArrow, BsArrowRight } from 'react-icons/bs';
import ModalButton from './ModalButton';

const points = [
  { title: 'Growth', Icon: FaThumbsUp, color: '#ffe083' },
  { title: 'Revenue', Icon: BsGraphUpArrow, color: '#8cc3a5' },
];

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about-panel">
          <div className="about-copy" data-reveal>
            <span className="tag">About Company</span>
            <h2>We believe in doing the right thing</h2>
            <p>Foster a supportive and inclusive environment where our team can thrive. We believe in doing the right thing, always.</p>
            <ul className="points">
              {points.map(({ title, Icon, color }) => (
                <li key={title}>
                  <span style={{ background: color }}><Icon aria-hidden="true" /></span>
                  <h3>{title}</h3>
                  <p>Our mission&rsquo;s to drive grow &amp; improve progress.</p>
                </li>
              ))}
            </ul>
            <ModalButton className="btn-outline" modal={{ title: 'About FitBegin', text: 'Foster a supportive and inclusive environment where our team can thrive. We believe in doing the right thing, always.' }}>
              Learn More <BsArrowRight aria-hidden="true" />
            </ModalButton>
          </div>
          <div className="about-photo" data-reveal>
            <Image src="/images/about.webp" alt="Group fitness class doing a cardio routine" width={379} height={684} unoptimized />
          </div>
        </div>
      </div>
    </section>
  );
}
