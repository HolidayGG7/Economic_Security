import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProgramsByCategory, categoryNames as catNames } from '../data/programsData';
import ScrollAnimation from '../components/ScrollAnimation';
import './CategoryPrograms.css';

const categoryNames = {
  'green_economy': 'Зелёная экономика',
  'industrial_development': 'Промышленное развитие',
  'employment': 'Занятость населения',
  'agricultural_development': 'Сельское хозяйство',
  'digital_economy': 'Цифровая экономика',
  'infrastructure': 'Инфраструктура',
  'tourism': 'Туризм',
  'education': 'Образование',
  'healthcare': 'Здравоохранение'
};

const categoryDescriptions = {
  'green_economy': 'Программы развития возобновляемой энергетики и экологически чистых технологий',
  'industrial_development': 'Модернизация промышленности и создание новых производственных мощностей',
  'employment': 'Создание рабочих мест и снижение уровня безработицы в регионах',
  'agricultural_development': 'Развитие сельского хозяйства и повышение продовольственной безопасности',
  'digital_economy': 'Цифровизация экономики и развитие IT-сектора',
  'infrastructure': 'Модернизация инфраструктуры и улучшение жилищных условий',
  'tourism': 'Развитие туристической отрасли и культурного наследия',
  'education': 'Модернизация системы образования и повышение качества обучения',
  'healthcare': 'Развитие здравоохранения и повышение доступности медицинских услуг'
};

const CategoryPrograms = () => {
  const { category } = useParams();
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    // Use hardcoded data instead of API
    setLoading(true);
    const filteredPrograms = getProgramsByCategory(category);
    setPrograms(filteredPrograms);
    setLoading(false);
  }, [category]);

  const formatBudget = (budget) => {
    if (budget >= 1000000000) {
      return `${(budget / 1000000000).toFixed(1)} млрд`;
    } else if (budget >= 1000000) {
      return `${(budget / 1000000).toFixed(1)} млн`;
    }
    return budget.toLocaleString();
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'in_progress': return 'var(--neon-cyan)';
      case 'planned': return 'var(--neon-yellow)';
      case 'completed': return 'var(--neon-green)';
      default: return 'var(--text-secondary)';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'in_progress': return 'В процессе';
      case 'planned': return 'Запланировано';
      case 'completed': return 'Завершено';
      default: return status;
    }
  };

  if (loading) {
    return (
      <div className="category-programs">
        <div className="loading">
          <div className="loader"></div>
          <p>Загрузка программ...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="category-programs">
      <div className="category-hero">
        <ScrollAnimation animation="fadeIn">
          <div className="category-hero-content">
            <h1 className="category-title">{categoryNames[category] || category}</h1>
            <p className="category-description">{categoryDescriptions[category]}</p>
            <div className="category-stats">
              <div className="stat-item">
                <span className="stat-number">{programs.length}</span>
                <span className="stat-label">Программ</span>
              </div>
            </div>
          </div>
        </ScrollAnimation>
      </div>

      <div className="category-content container">
        {error && <div className="error-message">{error}</div>}

        {programs.length === 0 ? (
          <div className="no-programs">
            <h3>Программы не найдены</h3>
            <p>В данной категории пока нет программ</p>
            <Link to="/programs" className="btn-primary">
              Все программы
            </Link>
          </div>
        ) : (
          <div className="programs-grid">
            {programs.map((program, index) => (
              <ScrollAnimation key={program.id} animation="slideInUp" delay={index * 100}>
                <Link to={`/programs/${program.id}`} className="program-card">
                  <div className="program-card-header">
                    <h3 className="program-title">{program.title}</h3>
                    <span
                      className="program-status"
                      style={{ color: getStatusColor(program.status) }}
                    >
                      {getStatusText(program.status)}
                    </span>
                  </div>

                  <p className="program-description">
                    {program.description.substring(0, 150)}...
                  </p>

                  <div className="program-meta">
                    <div className="meta-item">
                      <i className="icon">📍</i>
                      <span>{program.region}</span>
                    </div>
                    <div className="meta-item">
                      <i className="icon">💰</i>
                      <span>{formatBudget(program.budget)} UZS</span>
                    </div>
                  </div>

                  <div className="program-indicators">
                    {program.target_jobs_created && (
                      <div className="indicator">
                        <span className="indicator-label">Рабочие места:</span>
                        <span className="indicator-value">{program.target_jobs_created.toLocaleString()}</span>
                      </div>
                    )}
                    {program.expected_gdp_growth && (
                      <div className="indicator">
                        <span className="indicator-label">Рост ВВП:</span>
                        <span className="indicator-value">{program.expected_gdp_growth}%</span>
                      </div>
                    )}
                  </div>

                  <div className="program-footer">
                    <span className="program-agency">{program.implementing_agency}</span>
                    <span className="view-details">Подробнее →</span>
                  </div>
                </Link>
              </ScrollAnimation>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryPrograms;
