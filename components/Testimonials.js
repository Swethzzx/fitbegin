import Image from 'next/image';
import { FaStar, FaQuoteLeft } from 'react-icons/fa6';
import { testimonials } from '@/data/content';

export default function Testimonials() {
  return (
    <section className="testimonials">
      <div className="container">
        <header className="section-head plain" data-reveal>
          <h2>Testimonial</h2>
          <p>See what our customers have to say about their experience working with us.</p>
        </header>
        <ul className="testimonial-grid">
          {testimonials.map(({ name, role, image, bg, quote }) => (
            <li key={name} data-reveal>
              <figure className="testimonial" style={{ '--bg': bg }}>
                <FaQuoteLeft className="quote-mark" aria-hidden="true" />
                <Image src={image} alt="" width={112} height={112} unoptimized />
                <blockquote>&quot; {quote} &quot;</blockquote>
                <div className="stars" role="img" aria-label="Rated 5 out of 5">
                  {[0, 1, 2, 3, 4].map((i) => <FaStar key={i} aria-hidden="true" />)}
                </div>
                <figcaption><strong>{name}</strong>{role}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
