import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import interior from './assets/studio-interior.jpg';
import studioLook from './assets/studio-look.jpg';
import detail from './assets/hair-detail.jpg';
import './styles.css';

const instagram = 'https://www.instagram.com/wavehair_studio/';
const maps = 'https://maps.app.goo.gl/TRKquo2yRfpCuv9X8?g_st=ic';
const phone = '095 830 59 10';
const tel = 'tel:+380958305910';
const address = 'проспект Незалежності, 131, Чернівці, Чернівецька область, 58000';

const navigation = [
  ['services', 'Послуги'], ['about', 'Про студію'], ['gallery', 'Галерея'],
  ['reviews', 'Відгуки'], ['contacts', 'Контакти'],
];

const services = [
  ['Нарощування на нанокапсулах', 'Пасма кріплять до власного волосся за допомогою невеликих капсул. Довжину й відтінок можна обговорити зі студією.'],
  ['Корекція нарощування', 'Оновлення кріплень нарощених пасом після відростання волосся.'],
  ['Фарбування й догляд', 'Фарбування та догляд за волоссям за один візит.'],
  ['Приховані капсули', 'Капсули розміщують під верхніми пасмами волосся.'],
  ['Навчання Smart NANO', 'Деталі навчання з нанокапсульного нарощування можна уточнити в студії.'],
];

const gallery = [
  { src: studioLook, alt: 'Довге темне волосся у двох ракурсах на тлі студії', caption: 'Образ у двох ракурсах', href: instagram + 'p/DfeJxW4i0II/', width: 550, height: 640 },
  { src: detail, alt: 'Каштанове волосся крупним планом', caption: 'Волосся крупним планом', href: instagram + 'p/Df71uhPiH74/', width: 640, height: 640 },
  { src: interior, alt: 'Дзеркала й робочі крісла у світлій залі студії', caption: 'Інтер’єр студії', href: maps, width: 768, height: 1024 },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        target.classList.add('entered');
        observer.unobserve(target);
      });
    }, { threshold: 0.16 });
    document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a className="skip" href="#main">Перейти до вмісту</a>
      <header className="header">
        <div className="wrap header-inner" onKeyDown={(event) => {
          if (event.key === 'Escape' && menuOpen) {
            setMenuOpen(false);
            menuToggle.current?.focus();
          }
        }}>
          <a className="brand" href="#main" onClick={() => setMenuOpen(false)}>WAVE <span>HAIR STUDIO</span></a>
          <button ref={menuToggle} className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Закрити' : 'Меню'}</button>
          <nav id="navigation" className={menuOpen ? 'nav is-open' : 'nav'} aria-label="Основна навігація">
            {navigation.map(([id, label]) => <a key={id} href={'#' + id} onClick={() => setMenuOpen(false)}>{label}</a>)}
          </nav>
          <a className="header-book" href={instagram}>Записатися</a>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero wrap" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="kicker">Студія нарощування · Чернівці</p>
            <h1 id="hero-title">WAVE<br /><em>HAIR STUDIO</em></h1>
            <span className="wave hero-wave" aria-hidden="true" />
            <p className="hero-lead">Нарощування волосся на нанокапсулах у Чернівцях</p>
            <div className="actions">
              <a className="button primary" href={instagram}>Записатися</a>
              <a className="button secondary" href="#services">Переглянути послуги</a>
            </div>
          </div>
          <figure className="hero-image">
            <img src={interior} alt={gallery[2].alt} width="768" height="1024" fetchPriority="high" />
            <figcaption>Студія на проспекті Незалежності, 131</figcaption>
          </figure>
        </section>

        <section className="section wrap" id="services" aria-labelledby="services-title">
          <h2 id="services-title" data-reveal>Послуги студії</h2>
          <ul className="service-grid">
            {services.map(([title, description]) => (
              <li key={title} data-reveal>
                <span className="wave" aria-hidden="true" />
                <h3>{title}</h3><p>{description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="about" id="about" aria-labelledby="about-title">
          <div className="wrap about-inner" data-reveal>
            <h2 id="about-title">Про WAVE</h2>
            <div>
              <p>WAVE HAIR STUDIO — студія нарощування волосся на нанокапсулах у Чернівцях. Тут також роблять корекцію й поєднують фарбування з доглядом за волоссям.</p>
              <p>Щоб обговорити бажаний результат, вартість або навчання Smart NANO, напишіть у студію.</p>
              <a className="text-link" href={instagram}>Написати в Instagram</a>
            </div>
          </div>
        </section>

        <section className="section wrap" id="gallery" aria-labelledby="gallery-title">
          <h2 id="gallery-title" data-reveal>Галерея студії</h2>
          <div className="gallery">
            {gallery.map(({ src, alt, caption, href, width, height }) => (
              <figure key={href} data-reveal>
                <a href={href} aria-label={caption + (href === maps ? ' у Google Maps' : ' в Instagram')}>
                  <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
                </a>
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="reviews wrap" id="reviews" aria-labelledby="reviews-title">
          <div data-reveal>
            <h2 id="reviews-title">Відгуки в Google</h2>
            <p className="rating"><strong>5,0</strong><span aria-hidden="true">★★★★★</span><span>7 відгуків</span></p>
          </div>
          <a className="button secondary" href={maps}>Читати відгуки в Google</a>
        </section>

        <section className="section wrap contact" id="contacts" aria-labelledby="contact-title">
          <div data-reveal><h2 id="contact-title">Як нас знайти</h2><p>Для запису напишіть у студію або зателефонуйте.</p></div>
          <div>
            <address>
              <p>{address}</p>
              <p><a href={tel}>{phone}</a></p>
              <p><a href={instagram}>@wavehair_studio</a></p>
            </address>
            <div className="actions">
              <a className="button primary" href={tel}>Подзвонити</a>
              <a className="button secondary" href={maps}>Відкрити в Google Maps</a>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="wrap footer-inner">
          <a className="brand" href="#main">WAVE <span>HAIR STUDIO</span></a>
          <address>{address}</address>
          <a href={tel}>{phone}</a>
          <a href={instagram}>Instagram</a>
        </div>
      </footer>
    </>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
