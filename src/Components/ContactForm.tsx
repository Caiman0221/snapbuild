import React, { useState } from 'react';
import '../styles/components.scss';

interface FormData {
  name: string;
  company: string;
  email: string;
  interest: string;
  comment: string;
}

interface FormErrors {
  name?: string;
  email?: string;
}

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    company: '',
    email: '',
    interest: 'Сайты',
    comment: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = (name: string, value: string) => {
    if (name === 'name') {
      return value.trim() === '' ? 'Введите имя' : undefined;
    }
    if (name === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (value.trim() === '') return 'Введите email';
      if (!emailRegex.test(value)) return 'Некорректный формат email';
      return undefined;
    }
    return undefined;
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const error = validate(name, value);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nameError = validate('name', formData.name);
    const emailError = validate('email', formData.email);

    if (nameError || emailError) {
      setErrors({ name: nameError, email: emailError });
      return;
    }

    setIsSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      company: '',
      email: '',
      interest: 'Сайты',
      comment: '',
    });
    setErrors({});
    setIsSubmitted(false);
  };

  return (
    <section className="contact dds-contact" id="contact">
      <div className="dds-contact-header">
        <p className="dds-contact-eyebrow">Связаться с нами</p>
        <h2 className="dds-contact-title">Готовы ускорить ваш маркетинг?</h2>
        <p className="dds-contact-subtitle">Оставьте заявку, и наш эксперт свяжется с вами для демонстрации возможностей платформы под ваши задачи.</p>
      </div>

      <div className="dds-contact-container">
        {!isSubmitted ? (
          <form className="dds-contact-form" onSubmit={handleSubmit} noValidate>
            <div className="dds-contact-row">
              <div className="dds-contact-field">
                <label className="dds-contact-label">Имя *</label>
                <input
                  type="text"
                  name="name"
                  className={`dds-contact-input ${errors.name ? 'is-error' : ''}`}
                  value={formData.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Иван Иванов"
                  required
                />
                {errors.name && <span className="dds-contact-error">{errors.name}</span>}
              </div>
              <div className="dds-contact-field">
                <label className="dds-contact-label">Компания</label>
                <input
                  type="text"
                  name="company"
                  className="dds-contact-input"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="ООО Орбита"
                />
              </div>
            </div>

            <div className="dds-contact-row">
              <div className="dds-contact-field">
                <label className="dds-contact-label">Email *</label>
                <input
                  type="email"
                  name="email"
                  className={`dds-contact-input ${errors.email ? 'is-error' : ''}`}
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="ivan@company.ru"
                  required
                />
                {errors.email && <span className="dds-contact-error">{errors.email}</span>}
              </div>
              <div className="dds-contact-field">
                <label className="dds-contact-label">Что интересует</label>
                <select
                  name="interest"
                  className="dds-contact-select"
                  value={formData.interest}
                  onChange={handleChange}
                  onBlur={handleBlur}
                >
                  <option value="Сайты">Сайты</option>
                  <option value="Изображения">Изображения</option>
                  <option value="Видео">Видео</option>
                  <option value="Баннеры">Баннеры</option>
                  <option value="Презентации">Презентации</option>
                </select>
              </div>
            </div>

            <div className="dds-contact-field">
              <label className="dds-contact-label">Комментарий</label>
              <textarea
                name="comment"
                className="dds-contact-textarea"
                value={formData.comment}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Расскажите о ваших задачах..."
                rows={4}
              />
            </div>

            <button type="submit" className="dds-btn dds-btn--l dds-btn--primary dds-contact-submit">
              Отправить заявку
            </button>
          </form>
        ) : (
          <div className="dds-contact-success">
            <div className="dds-contact-success-icon">✓</div>
            <h3 className="dds-contact-success-title">Заявка успешно отправлена!</h3>
            <p className="dds-contact-success-text">Спасибо за интерес к Снэпбилду. Мы свяжемся с вами в течение рабочего дня.</p>
            <button className="dds-btn dds-btn--l dds-btn--secondary" onClick={handleReset}>
              Отправить ещё одну
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ContactForm;
