import React from 'react';
import '../styles/components.scss';

interface Scenario {
  role: string;
  title: string;
  description: string;
  metric: string;
}

const scenarios: Scenario[] = [
  {
    role: 'Маркетинг',
    title: 'Запуск рекламной кампании за час',
    description: 'Генерируйте полный набор баннеров и посадочную страницу из одного текстового описания. AI автоматически адаптирует контент под разные сегменты аудитории.',
    metric: 'CTR выше на 35% за счет персонализации',
  },
  {
    role: 'Дизайн',
    title: 'Масштабирование дизайн-системы',
    description: 'Освободите дизайнеров от рутинных правок. Платформа берет на себя создание типовых страниц и элементов, строго следуя вашим компонентам в Figma.',
    metric: 'В 5 раз меньше времени на рутину',
  },
  {
    role: 'Продажи',
    title: 'Персонализированные предложения',
    description: 'Создавайте уникальные презентации и лендинги под каждого клиента за 2 минуты. Добавляйте кейсы и логотипы партнеров автоматически.',
    metric: 'Конверсия в сделку +20%',
  },
  {
    role: 'Продукт',
    title: 'Быстрое прототипирование',
    description: 'Проверяйте продуктовые гипотезы с реальным дизайном. Создавайте интерактивные прототипы новых фич и собирайте фидбек без участия разработчиков.',
    metric: 'Тестирование гипотез в 3 раза быстрее',
  },
];

const Scenarios: React.FC = () => {
  return (
    <section className="scenarios dds-scenarios" id="scenarios">
      <div className="dds-scenarios-header">
        <p className="dds-scenarios-eyebrow">Сценарии использования</p>
        <h2 className="dds-scenarios-title">Решения для всей команды</h2>
        <p className="dds-scenarios-subtitle">Снэпбилд объединяет разные отделы в едином рабочем процессе, ускоряя путь от идеи до реализации.</p>
      </div>

      <div className="dds-scenarios-grid">
        {scenarios.map((item, idx) => (
          <div key={idx} className="dds-scenarios-card">
            <span className="dds-scenarios-badge">{item.role}</span>
            <h3 className="dds-scenarios-card-title">{item.title}</h3>
            <p className="dds-scenarios-card-desc">{item.description}</p>
            <div className="dds-scenarios-metric">
              <span className="dds-scenarios-metric-label">Результат:</span>
              <span className="dds-scenarios-metric-value">{item.metric}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Scenarios;
