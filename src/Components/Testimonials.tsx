import React, { useState, useEffect } from 'react';
import '../styles/components.scss';

interface Testimonial {
  quote: string;
  author: string;
  position: string;
  company: string;
}

const testimonials: Testimonial[] = [
  {
    quote: 'С внедрением Снэпбилда мы сократили время на подготовку рекламных баннеров в 4 раза. Теперь маркетологи сами создают креативы, не отвлекая дизайн-команду от стратегических задач.',
    author: 'Алексей Волков',
    position: 'Head of Marketing',
    company: 'Нордвектор',
  },
  {
    quote: 'Платформа позволила нам масштабировать производство контента для 15 региональных филиалов, сохранив при этом 100% точность соблюдения гайдбука бренда. Результат превзошел ожидания.',
    author: 'Марина Соколова',
    position: 'Бренд-директор',
    company: 'Орбита Ритейл',
  },
  {
    quote: 'Интеграция с нашей дизайн-системой в Figma прошла бесшовно. Теперь генерация посадочных страниц занимает минуты, а не дни, что критично для наших коротких маркетинговых циклов.',
    author: 'Дмитрий Краснов',
    position: 'Product Owner',
    company: 'ТехноСфера',
  },
];

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(next, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="testimonials dds-testimonials" id="testimonials">
      <div className="dds-testimonials-header">
        <p className="dds-testimonials-eyebrow">Отзывы клиентов</p>
        <h2 className="dds-testimonials-title">Нам доверяют лидеры рынка</h2>
        <p className="dds-testimonials-subtitle">Узнайте, как Снэпбилд помогает компаниям оптимизировать производство маркетинговых материалов.</p>
      </div>

      <div className="dds-testimonials-slider">
        <div className="dds-testimonials-track" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
          {testimonials.map((item, idx) => (
            <div key={idx} className="dds-testimonials-slide">
              <blockquote className="dds-testimonials-quote">
                «{item.quote}»
              </blockquote>
              <div className="dds-testimonials-author">
                <div className="dds-testimonials-author-info">
                  <span className="dds-testimonials-name">{item.author}</span>
                  <span className="dds-testimonials-meta">{item.position}, {item.company}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="dds-testimonials-controls">
          <button className="dds-testimonials-nav-btn prev" onClick={prev} aria-label="Предыдущий отзыв">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 24L12 16L20 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <div className="dds-testimonials-dots">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                className={`dds-testimonials-dot ${idx === currentIndex ? 'is-active' : ''}`}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Перейти к отзыву ${idx + 1}`}
              />
            ))}
          </div>
          <button className="dds-testimonials-nav-btn next" onClick={next} aria-label="Следующий отзыв">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 24L20 16L12 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
