import { FaPersonWalking, FaShower, FaUsers } from 'react-icons/fa6';
import { GiFruitBowl, GiWeightLiftingUp } from 'react-icons/gi';
import { BiCabinet } from 'react-icons/bi';
import { facilities } from '@/data/content';

const icons = { trainer: FaPersonWalking, nutrition: GiFruitBowl, instruments: GiWeightLiftingUp, shower: FaShower, locker: BiCabinet, community: FaUsers };

export default function Facilities() {
  return (
    <section className="facilities">
      <div className="container">
        <header className="section-head" data-reveal>
          <p className="kicker">WHY CHOOSE US</p>
          <h2>Top Facilities</h2>
          <p>Discover a wide range of premium amenities designed to enhance your workout experience and support your fitness goals perfectly.</p>
        </header>
        <ul className="facility-grid">
          {facilities.map(({ icon, tint, title, text }) => {
            const Icon = icons[icon];
            return (
              <li key={title} data-reveal>
                <article className="facility">
                  <span className="facility-icon" style={{ '--tint': tint }}><span><Icon aria-hidden="true" /></span></span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <Icon className="watermark" aria-hidden="true" />
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
