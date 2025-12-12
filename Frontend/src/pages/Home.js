import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import TypingText from '../components/TypingText';
import ScrollAnimation from '../components/ScrollAnimation';
import { getStatistics } from '../data/programsData';
import './Home.css';

const Home = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Use hardcoded data instead of API
    const statistics = getStatistics();
    setStats({
      overall: {
        total_programs: statistics.total_programs,
        total_budget: statistics.total_budget,
        total_jobs_created: statistics.total_jobs,
        total_population_affected: statistics.total_population
      }
    });
    setLoading(false);
  }, []);

  const formatNumber = (num) => {
    if (!num) return '0';
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  };

  const formatCurrency = (amount) => {
    if (!amount) return '0';
    return (amount / 1000000000).toFixed(1);
  };

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background">
          <div className="hero-grid"></div>
        </div>

        <div className="container">
          <div className="hero-content">
            <ScrollAnimation animation="slideInUp">
              <h1 className="hero-title">
                <TypingText
                  text="Перспективные программы"
                  speed={60}
                />
              </h1>
            </ScrollAnimation>

            <ScrollAnimation animation="slideInUp" delay={1500}>
              <h2 className="hero-subtitle">
                социально-экономического развития территорий
              </h2>
            </ScrollAnimation>

            <ScrollAnimation animation="slideInUp" delay={2000}>
              <p className="hero-description">
                Республика Узбекистан нацелена на достижение высоких показателей
                экономического роста, создания рабочих мест и снижения уровня бедности
                через комплексные программы развития регионов.
              </p>
            </ScrollAnimation>

            <ScrollAnimation animation="slideInUp" delay={2500}>
              <div className="hero-buttons">
                <Link to="/programs">
                  <button className="btn btn-primary">
                    Просмотреть программы
                  </button>
                </Link>
                <a href="#statistics">
                  <button className="btn btn-secondary">
                    Статистика
                  </button>
                </a>
              </div>
            </ScrollAnimation>
          </div>
        </div>

        <div className="scroll-indicator animate-float">
          <div className="scroll-arrow"></div>
        </div>
      </section>

      {/* Statistics Section */}
      <section id="statistics" className="statistics-section">
        <div className="container">
          <ScrollAnimation animation="slideInUp">
            <h2 className="section-title text-center">
              <span className="text-gradient">Ключевые показатели</span>
            </h2>
          </ScrollAnimation>

          {loading ? (
            <div className="flex-center" style={{ padding: '60px 0' }}>
              <div className="spinner"></div>
            </div>
          ) : stats && (
            <div className="stats-grid grid grid-4">
              <ScrollAnimation animation="slideInUp" delay={100}>
                <div className="stat-card card">
                  <div className="stat-icon">📋</div>
                  <div className="stat-number">
                    {formatNumber(stats.overall.total_programs)}
                  </div>
                  <div className="stat-label">Всего программ</div>
                </div>
              </ScrollAnimation>

              <ScrollAnimation animation="slideInUp" delay={200}>
                <div className="stat-card card">
                  <div className="stat-icon">🚀</div>
                  <div className="stat-number">
                    {formatNumber(stats.overall.in_progress_programs)}
                  </div>
                  <div className="stat-label">В процессе</div>
                </div>
              </ScrollAnimation>

              <ScrollAnimation animation="slideInUp" delay={300}>
                <div className="stat-card card">
                  <div className="stat-icon">💼</div>
                  <div className="stat-number">
                    {formatNumber(stats.overall.total_target_jobs)}
                  </div>
                  <div className="stat-label">Целевые рабочие места</div>
                </div>
              </ScrollAnimation>

              <ScrollAnimation animation="slideInUp" delay={400}>
                <div className="stat-card card">
                  <div className="stat-icon">💰</div>
                  <div className="stat-number">
                    {formatCurrency(stats.overall.total_budget)} млрд
                  </div>
                  <div className="stat-label">Общий бюджет (UZS)</div>
                </div>
              </ScrollAnimation>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <ScrollAnimation animation="slideInUp">
            <h2 className="section-title text-center">
              <span className="text-gradient">Основные направления</span>
            </h2>
          </ScrollAnimation>

          <div className="features-grid grid grid-3">
            <ScrollAnimation animation="slideInLeft" delay={100}>
              <Link to="/category/industrial_development" className="feature-card card">
                <div className="feature-icon">🏭</div>
                <h3>Промышленное развитие</h3>
                <p>
                  Рост объема промышленного производства на 7-8%, модернизация
                  предприятий и создание новых производственных мощностей.
                </p>
              </Link>
            </ScrollAnimation>

            <ScrollAnimation animation="slideInUp" delay={200}>
              <Link to="/category/green_economy" className="feature-card card">
                <div className="feature-icon">🌱</div>
                <h3>Зеленая экономика</h3>
                <p>
                  Установка солнечных панелей мощностью 785 МВт, развитие
                  возобновляемых источников энергии и экологических инициатив.
                </p>
              </Link>
            </ScrollAnimation>

            <ScrollAnimation animation="slideInRight" delay={300}>
              <Link to="/category/employment" className="feature-card card">
                <div className="feature-icon">💼</div>
                <h3>Занятость населения</h3>
                <p>
                  Создание новых рабочих мест, профессиональное обучение,
                  снижение безработицы и уровня бедности в регионах.
                </p>
              </Link>
            </ScrollAnimation>

            <ScrollAnimation animation="slideInLeft" delay={400}>
              <Link to="/category/agricultural_development" className="feature-card card">
                <div className="feature-icon">🌾</div>
                <h3>Сельское хозяйство</h3>
                <p>
                  Развитие плодоовощеводства, животноводства, эффективное
                  использование земельных ресурсов.
                </p>
              </Link>
            </ScrollAnimation>

            <ScrollAnimation animation="slideInUp" delay={500}>
              <Link to="/category/digital_economy" className="feature-card card">
                <div className="feature-icon">💻</div>
                <h3>Цифровая экономика</h3>
                <p>
                  Рост сектора рыночных услуг на 15-17%, цифровизация экономики,
                  развитие IT-сектора.
                </p>
              </Link>
            </ScrollAnimation>

            <ScrollAnimation animation="slideInRight" delay={600}>
              <Link to="/category/infrastructure" className="feature-card card">
                <div className="feature-icon">🏗️</div>
                <h3>Инфраструктура</h3>
                <p>
                  Улучшение жилищно-коммунальных условий, благоустройство
                  территорий, модернизация дорог.
                </p>
              </Link>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <ScrollAnimation animation="slideInUp">
            <div className="cta-card card">
              <h2>Присоединяйтесь к развитию экономики</h2>
              <p>
                Узнайте больше о программах социально-экономического развития и их
                влиянии на регионы Узбекистана
              </p>
              <div className="cta-buttons">
                <Link to="/programs">
                  <button className="btn btn-primary">
                    Смотреть все программы
                  </button>
                </Link>
                <Link to="/register">
                  <button className="btn btn-secondary">
                    Создать аккаунт
                  </button>
                </Link>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </section>
    </div>
  );
};

export default Home;
