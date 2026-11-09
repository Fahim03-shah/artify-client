import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Typewriter } from 'react-simple-typewriter';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa6';
import { FALLBACK_IMAGE } from '../lib/constants';

const SLIDES = [
  {
    id: 'welcome',
    tone: 'tone-ember',
    eyebrow: 'Welcome to Artify',
    title: 'A gallery wall for',
    typed: ['painters.', 'illustrators.', 'photographers.', 'sculptors.', 'dreamers.'],
    text: 'Upload your work, wander through other artists’ galleries and build a collection that feels like yours.',
    primary: { label: 'Explore Artworks', to: '/explore' },
    secondary: { label: 'Share your art', to: '/add-artwork' },
  },
  {
    id: 'artists',
    tone: 'tone-ocean',
    eyebrow: 'Rising voices',
    title: 'Meet the artists the community keeps coming back to.',
    text: 'From quiet charcoal studies to glowing digital cityscapes, see who is collecting the most appreciation right now.',
    primary: { label: 'See the most loved', to: '/explore?sort=popular' },
  },
  {
    id: 'curate',
    tone: 'tone-forest',
    eyebrow: 'Curate your own',
    title: 'Keep the pieces that stop you mid-scroll.',
    text: 'Like what moves you, save favorites to your own wall and come back to them whenever you need a little inspiration.',
    primary: { label: 'Start collecting', to: '/my-favorites' },
    secondary: { label: 'Browse by category', to: '/explore' },
  },
];

const INTERVAL = 6500;

export default function HeroSlider({ artworks = [] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => setActive((index) => (index + 1) % SLIDES.length), INTERVAL);
    return () => clearInterval(timer);
  }, [paused]);

  const go = (index) => setActive((index + SLIDES.length) % SLIDES.length);

  return (
    <section
      className="hero"
      aria-roledescription="carousel"
      aria-label="Artify highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="hero__stage">
        {SLIDES.map((slide, index) => {
          const art = artworks.length ? artworks[index % artworks.length] : null;
          const Heading = index === 0 ? 'h1' : 'h2';
          const isActive = index === active;

          return (
            <div
              key={slide.id}
              className={`hero__slide ${slide.tone}${isActive ? ' is-active' : ''}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${SLIDES.length}`}
              aria-hidden={!isActive}
            >
              <div className="container hero__inner">
                <div>
                  <p className="section-eyebrow">{slide.eyebrow}</p>
                  <Heading className="hero__title">
                    {slide.title}
                    {slide.typed && (
                      <span className="hero__type">
                        <Typewriter
                          words={slide.typed}
                          loop={0}
                          cursor
                          cursorStyle="|"
                          typeSpeed={70}
                          deleteSpeed={40}
                          delaySpeed={1700}
                        />
                      </span>
                    )}
                  </Heading>
                  <p className="hero__text">{slide.text}</p>
                  <div className="hero__cta">
                    <Link to={slide.primary.to} className="btn btn-primary">
                      {slide.primary.label}
                    </Link>
                    {slide.secondary && (
                      <Link to={slide.secondary.to} className="btn btn-ghost">
                        {slide.secondary.label}
                      </Link>
                    )}
                  </div>
                </div>

                {art ? (
                  <Link to={`/artworks/${art._id}`} className="hero__frame" aria-label={`View ${art.title} by ${art.userName}`}>
                    <img
                      src={art.imageUrl}
                      alt=""
                      onError={(event) => {
                        event.currentTarget.src = FALLBACK_IMAGE;
                      }}
                    />
                    <div className="hero__caption">
                      <strong>{art.title}</strong>
                      <span>by {art.userName}</span>
                    </div>
                  </Link>
                ) : (
                  <div className="hero__frame" aria-hidden="true">
                    <div className="hero__frame-empty" />
                    <div className="hero__caption">
                      <strong>Your artwork here</strong>
                      <span>Be the first on the wall</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="hero__controls">
        <div className="container">
          <div className="hero__dots">
            {SLIDES.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                className={`hero__dot${index === active ? ' is-active' : ''}`}
                onClick={() => go(index)}
                aria-label={`Show slide ${index + 1}`}
                aria-current={index === active}
              />
            ))}
          </div>
          <div className="hero__arrows">
            <button type="button" className="icon-btn" onClick={() => go(active - 1)} aria-label="Previous slide">
              <FaChevronLeft />
            </button>
            <button type="button" className="icon-btn" onClick={() => go(active + 1)} aria-label="Next slide">
              <FaChevronRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
