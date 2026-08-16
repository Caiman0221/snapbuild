import React, { useState } from 'react';
import '../styles/components.scss';

interface PricingPlan {
  name: string;
  description: string;
  priceMonthly: number;
  priceYearly: number;
  features: string[];
  isPopular?: boolean;
}

const plans: PricingPlan[] = [
  {
    name: 'Старт',
    description: 'Идеально для небольших проектов и тестирования гипотез',
    priceMonthly: 2900,
    priceYearly: 2400,
    features: ['1 дизайн-система', 'До 50 генераций в месяц', 'Базовые AI-модели', 'Экспорт в HTML/CSS', 'Поддержка в Telegram'],
  },
  {
    name: 'Команда',
    description: 'Оптимальный выбор для растущих маркетинговых отделов',
    priceMonthly: 7900,
    priceYearly: 6500,
    features: ['3 дизайн-системы', 'Безлимитные генерации', 'Продвинутые AI-модели', 'Экспорт в React/Vue/Angular', 'Приоритетная поддержка'],
    isPopular: true,
  },
  {
    name: 'Корпоративный',
    description: 'Полный контроль и кастомизация для крупных компаний',
    priceMonthly: 19900,
    priceYearly: 15900,
    features: ['Неограниченно дизайн-систем', 'SLA 99.9%', 'Персональный AI-стек', 'Развертывание в вашем облаке', 'Выделенный менеджер'],
  },
];

const Pricing: React.FC = () => {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section className="pricing dds-pricing" id="pricing">
      <div className="dds-pricing-header">
        <p className="dds-pricing-eyebrow">Тарифные планы</p>
        <h2 className="dds-pricing-title">Выберите подходящий масштаб</h2>
        <p className="dds-pricing-subtitle">Прозрачная стоимость без скрытых платежей. Масштабируйте производство контента эффективно.</p>
        
        <div className="dds-pricing-toggle-wrapper">
          <span className={`dds-pricing-toggle-label ${!isYearly ? 'is-active' : ''}`}>В месяц</span>
          <button 
            type="button"
            className={`dds-pricing-toggle-btn ${isYearly ? 'is-yearly' : ''}`}
            onClick={() => setIsYearly(!isYearly)}
            aria-label="Переключить период оплаты"
          >
            <span className="dds-pricing-toggle-cursor"></span>
          </button>
          <span className={`dds-pricing-toggle-label ${isYearly ? 'is-active' : ''}`}>В год <span className="dds-pricing-discount">-20%</span></span>
        </div>
      </div>

      <div className="dds-pricing-grid">
        {plans.map((plan) => (
          <div key={plan.name} className={`dds-pricing-card ${plan.isPopular ? 'is-popular' : ''}`}>
            {plan.isPopular && <div className="dds-pricing-brand-border" aria-hidden="true"></div>}
            {plan.isPopular && <div className="dds-pricing-badge">Популярный</div>}
            <h3 className="dds-pricing-plan-name">{plan.name}</h3>
            <p className="dds-pricing-plan-desc">{plan.description}</p>
            <div className="dds-pricing-price-wrapper">
              <span className="dds-pricing-price">
                {isYearly ? plan.priceYearly.toLocaleString() : plan.priceMonthly.toLocaleString()}
              </span>
              <span className="dds-pricing-currency">₽/мес</span>
            </div>
            <ul className="dds-pricing-features">
              {plan.features.map((feature, idx) => (
                <li key={idx} className="dds-pricing-feature">
                  <span className="dds-pricing-feature-check">✓</span>
                  {feature}
                </li>
              ))}
            </ul>
            <button className={`dds-btn dds-btn--l ${plan.isPopular ? 'dds-btn--primary' : 'dds-btn--secondary'} dds-pricing-cta`}>
              Попробовать бесплатно
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;
