import Image from 'next/image';
import { BsArrowUpRight } from 'react-icons/bs';
import { services } from '@/data/content';
import ModalButton from './ModalButton';

export default function Services() {
  return (
    <section id="services" className="services">
      <div className="container">
        <header className="section-head plain" data-reveal>
          <h2>Services</h2>
          <p>Train smarter, eat better, and recover faster with our complete range of services.</p>
        </header>
        <ul className="service-grid">
          {services.map(({ title, image, bg, ring }) => (
            <li key={title} data-reveal>
              <article className="service" style={{ '--bg': bg, '--ring': ring }}>
                <div className="service-photo">
                  <Image src={image} alt={title} width={218} height={213} unoptimized />
                </div>
                <h3>{title}</h3>
                <ModalButton className="round-arrow" aria-label={`Enquire about ${title}`} modal={{ title, text: `Ask us about ${title.toLowerCase()}.`, form: true }}>
                  <BsArrowUpRight aria-hidden="true" />
                </ModalButton>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
