'use client';
import Image from 'next/image';
import { useState } from 'react';
import { BsArrowRight } from 'react-icons/bs';
import { categories } from '@/data/content';
import ModalButton from './ModalButton';

const demo = (title) => ({ title, text: 'The full article is not part of the reference design, which covers the home page only.' });
const golf = 'HOW TO READ GOLF GREEN GRAIN LIKE A PRO';

export default function Blog() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="blog" className="blog">
      <div className="container">
        <header className="blog-head" data-reveal>
          <h2>BLOG</h2>
          <ModalButton className="btn-outline" modal={demo('Our Blog')}>Read Our Blog <BsArrowRight aria-hidden="true" /></ModalButton>
        </header>
        <div className="blog-grid">
          <article className="post-main" data-reveal>
            <Image src="/images/blog-main.webp" alt="Two women stretching after a workout" width={924} height={494} unoptimized />
            <div className="post-tab">
              <p>Category. <span>GYM</span><time>22 Feb</time></p>
              <h3><ModalButton modal={demo('Best full-body home gym machines!')}>BEST FULL-BODY<br />HOME GYM MACHINES!</ModalButton></h3>
            </div>
          </article>
          <article className="post-run" data-reveal>
            <h3>READY, SET, GO!<br />HOW TO START<br />RUNNING TO<br />STAY FIT</h3>
            <p>Walking Is Recognized As A Safe And Effective Mode Of Exercise When The Goal Is To Improve Fitness, Health, Or Both. Something As Simple As A Daily Brisk Walk Can Help Someone ...</p>
            {[0, 1].map((i) => (
              <ModalButton key={i} className="post-link" modal={demo(golf)}>{golf} <BsArrowRight aria-hidden="true" /></ModalButton>
            ))}
          </article>
          <article className="post-lazy" data-reveal>
            <h3><ModalButton modal={demo('Overcoming laziness in sports')}>OVERCOMING LAZINESS IN SPORTS</ModalButton></h3>
            <Image src="/images/blog-runner.webp" alt="Woman running with a blue visor" width={454} height={425} unoptimized />
          </article>
          <article className="post-athletic" data-reveal>
            <Image src="/images/blog-athletic.webp" alt="Woman holding a boat pose" width={458} height={377} unoptimized />
            <h3><ModalButton modal={demo('Athletic training')}>ATHLETIC TRAINING IS FTAN HARD STYLES OF TRAINING</ModalButton></h3>
          </article>
          <div className="post-categories" data-reveal>
            <ul>
              {categories.map((name) => (
                <li key={name}>
                  <button type="button" aria-pressed={selected === name} onClick={() => setSelected(selected === name ? null : name)}>{name}</button>
                </li>
              ))}
            </ul>
            <p className="selected" role="status">{selected && `No articles in “${selected}” yet.`}</p>
            <div className="all">
              <span>View All Categories</span>
              <ModalButton className="pill-arrow" aria-label="View all categories" modal={{ title: 'All categories', text: categories.join(' · ') }}>
                <BsArrowRight aria-hidden="true" />
              </ModalButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
