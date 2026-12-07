import { useLayoutEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import hairDetail from './assets/hair-detail.jpg';
import lengths from './assets/lengths.jpg';
import studioLook from './assets/studio-look.jpg';
import './styles.css';

gsap.registerPlugin(ScrollTrigger);

const instagram = 'https://www.instagram.com/wavehair_studio/';
const direct = 'https://ig.me/m/wavehair_studio';
const maps = 'https://maps.app.goo.gl/TRKquo2yRfpCuv9X8?g_st=ic';
const phone = '+380 95 830 59 10';
const call = 'tel:+380958305910';
const email = 'wavehair@gmail.com';

const services = [
  ['Нарощування', 'Нарощування волосся на нанокапсулах і техніка прихованих капсул.'],
  ['Корекція', 'Корекція нарощеного волосся.'],
  ['Фарбування й догляд', 'Фарбування та догляд за волоссям у комплексі.'],
];

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function MapsIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18.5 9.5c0 4.1-6.5 11-6.5 11s-6.5-6.9-6.5-11a6.5 6.5 0 1 1 13 0Z" />
      <circle cx="12" cy="9.5" r="2.3" />
    </svg>
  );
}

const benefits = [
  ['✧', 'Приховані нанокапсули', 'Студія працює з технікою прихованих капсул для нарощування волосся.'],
  ['◷', 'Корекція в шість рук', 'Кілька майстрів можуть працювати одночасно під час корекції.'],
  ['≈', 'Фарбування й догляд', 'Фарбування та догляд за волоссям можна поєднати в комплексі.'],
];

function App() {
  const main = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();

    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({ defaults: { ease: 'power2.out', duration: 0.65 } })
        .from('.hero-copy > *', { autoAlpha: 0, y: 18, stagger: 0.09 })
        .from('.hero-art', { autoAlpha: 0, scale: 0.97 }, 0.12);

      gsap.utils.toArray<HTMLElement>('.section, .works').forEach((section) => {
        gsap.from(section, {
          opacity: 0,
          y: 20,
          duration: 0.55,
          ease: 'power2.out',
          scrollTrigger: { trigger: section, start: 'top 90%', once: true },
        });
      });
    }, main);

    return () => media.revert();
  }, []);

  return (
    <>
      <header className="masthead wrap">
        <a className="wordmark" href="#top">WAVE <span>HAIR STUDIO</span></a>
        <nav aria-label="Навігація сайтом">
          <a href="#services">Послуги</a>
          <a href="#works">Роботи</a>
          <a href="#contacts">Контакти</a>
          <a className="icon-link" href={instagram} aria-label="Instagram Wave Hair Studio"><InstagramIcon /></a>
          <a className="icon-link" href={maps} aria-label="Wave Hair Studio в Google Maps"><MapsIcon /></a>
        </nav>
      </header>
      <main ref={main} id="top" className="wrap">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <h1 id="hero-title">Нарощування волосся</h1>
            <p>Нанокапсули, корекція, фарбування та догляд.</p>
            <div className="actions">
              <a className="button primary" href={direct}><InstagramIcon /> Записатися в Instagram</a>
              <a className="button" href={call}>Зателефонувати</a>
            </div>
          </div>
          <img className="hero-art" src={studioLook} alt="Довге темне волосся спереду та зі спини" width="550" height="640" fetchPriority="high" />
        </section>
        <section className="benefits" aria-labelledby="benefits-title">
          <h2 id="benefits-title">Чому обирають Wave</h2>
          <ul className="benefit-list">
            {benefits.map(([icon, title, description]) => (
              <li key={title}>
                <span className="benefit-icon" aria-hidden="true">{icon}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </section>
        <section className="section" id="services">
          <h2>Послуги</h2>
          <div className="service-photos">
            <a href={instagram + 'p/DgWxK1niXCG/'} aria-label="Варіанти довжини волосся в Instagram">
              <img src={lengths} alt="Варіанти довжини волосся від 40 до 70 см" width="487" height="640" loading="lazy" />
            </a>
            <a href={instagram + 'p/Df71uhPiH74/'} aria-label="Фото волосся крупним планом в Instagram">
              <img src={hairDetail} alt="Каштанове волосся крупним планом" width="640" height="640" loading="lazy" />
            </a>
          </div>
          <ul className="service-list">
            {services.map(([name, description]) => (
              <li key={name}><h3>{name}</h3><p>{description}</p></li>
            ))}
          </ul>
          <a className="text-link icon-link" href={direct}><InstagramIcon /> Уточнити вартість в Instagram</a>
        </section>
        <section className="works" id="works">
          <div>
            <h2>До і після</h2>
            <p>Добірка перевтілень у хайлайті студії.</p>
            <a className="button" href="https://www.instagram.com/stories/highlights/17874418782328979/">
              Дивитися «До і після» ↗
            </a>
          </div>
          <a className="works-preview" href={instagram + 'p/DfeJxW4i0II/'} aria-label="Відкрити фото студії в Instagram">
            <img src={studioLook} alt="Образ із довгим темним волоссям спереду й зі спини" width="550" height="640" loading="lazy" />
          </a>
        </section>
        <section className="section contacts" id="contacts">
          <h2>Контакти</h2>
          <div>
            <address>
              <p>Чернівці, проспект Незалежності, 131</p>
              <p>Пн–пт 10:00–19:00 · Сб–нд вихідні</p>
              <p><a href={call}>{phone}</a></p>
              <p><a href={'mailto:' + email}>{email}</a></p>
            </address>
            <a className="text-link icon-link" href={maps}><MapsIcon /> Відкрити в Google Maps</a>
          </div>
        </section>
      </main>
      <footer className="wrap footer">
        <span>Wave Hair Studio</span>
        <a className="icon-link" href={instagram}><InstagramIcon /> @wavehair_studio</a>
      </footer>
    </>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
