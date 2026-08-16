import React from 'react';
import '../styles/components.scss';

interface Integration {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const integrations: Integration[] = [
  {
    title: 'Дизайн-инструменты',
    description: 'Прямая синхронизация с Figma, Sketch и Adobe XD. Автоматический импорт токенов и компонентов в реальном времени.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 19l7-7 3 3-7 7-3-3z" />
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
        <path d="M2 2l7.5 1.5" />
        <path d="M14 11l7 7" />
      </svg>
    ),
  },
  {
    title: 'Контроль версий',
    description: 'Экспорт в React, Vue, Angular и чистый HTML. Интеграция с GitHub и GitLab для автоматических Pull Requests.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="18" cy="18" r="3" />
        <circle cx="6" cy="6" r="3" />
        <path d="M13 6h3a2 2 0 0 1 2 2v7" />
        <line x1="6" y1="9" x2="6" y2="21" />
      </svg>
    ),
  },
  {
    title: 'CI/CD конвейеры',
    description: 'Автоматическая сборка и деплой сгенерированных страниц. Поддержка Jenkins, GitHub Actions и GitLab CI.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
  {
    title: 'Хранилища и DAM',
    description: 'Подключение к корпоративным системам хранения медиафайлов. Интеграция с S3, Google Cloud и внутренними DAM.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
      </svg>
    ),
  },
];

const Integrations: React.FC = () => {
  return (
    <section className="integrations dds-integrations" id="integrations">
      <div className="dds-integrations-header">
        <p className="dds-integrations-eyebrow">Интеграции</p>
        <h2 className="dds-integrations-title">Вписывается в ваш стек</h2>
        <p className="dds-integrations-subtitle">Снэпбилд не требует смены инструментов. Мы подключаемся к тому, что вы уже используете.</p>
      </div>

      <div className="dds-integrations-grid">
        {integrations.map((item, idx) => (
          <div key={idx} className="dds-integrations-card">
            <div className="dds-integrations-card-icon">{item.icon}</div>
            <h3 className="dds-integrations-card-title">{item.title}</h3>
            <p className="dds-integrations-card-desc">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Integrations;
