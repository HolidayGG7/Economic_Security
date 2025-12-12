import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { programsData } from '../data/programsData';
import ScrollAnimation from '../components/ScrollAnimation';
import './Programs.css';

const Programs = () => {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    status: '',
    region: ''
  });
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 9,
    total: 0,
    pages: 0
  });

  const categories = {
    industrial_development: '🏭 Промышленность',
    agricultural_development: '🌾 Сельское хозяйство',
    infrastructure: '🏗️ Инфраструктура',
    social_services: '🏥 Социальные услуги',
    employment: '💼 Занятость',
    green_economy: '🌱 Зеленая экономика',
    digital_economy: '💻 Цифровая экономика',
    tourism: '✈️ Туризм',
    education: '📚 Образование',
    healthcare: '⚕️ Здравоохранение'
  };

  const statuses = {
    planned: 'Запланировано',
    in_progress: 'В процессе',
    completed: 'Завершено',
    suspended: 'Приостановлено'
  };

  useEffect(() => {
    // Use hardcoded data with client-side filtering
    setLoading(true);

    let filtered = [...programsData];

    // Apply filters
    if (filters.search) {
      filtered = filtered.filter(p =>
        p.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        p.description.toLowerCase().includes(filters.search.toLowerCase())
      );
    }
    if (filters.category) {
      filtered = filtered.filter(p => p.category === filters.category);
    }
    if (filters.status) {
      filtered = filtered.filter(p => p.status === filters.status);
    }
    if (filters.region) {
      filtered = filtered.filter(p =>
        p.region.toLowerCase().includes(filters.region.toLowerCase())
      );
    }

    // Apply pagination
    const startIndex = (pagination.page - 1) * pagination.limit;
    const endIndex = startIndex + pagination.limit;
    const paginatedPrograms = filtered.slice(startIndex, endIndex);

    setPrograms(paginatedPrograms);
    setPagination(prev => ({
      ...prev,
      total: filtered.length,
      pages: Math.ceil(filtered.length / prev.limit)
    }));

    setLoading(false);
  }, [filters, pagination.page, pagination.limit]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      category: '',
      status: '',
      region: ''
    });
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  const formatCurrency = (amount) => {
    if (!amount) return '0';
    return (amount / 1000000000).toFixed(1) + ' млрд UZS';
  };

  return (
    <div className="programs-page">
      <div className="programs-hero">
        <div className="container">
          <ScrollAnimation animation="slideInUp">
            <h1 className="programs-title">Программы развития</h1>
            <p className="programs-subtitle">
              Комплексные программы социально-экономического развития регионов Узбекистана
            </p>
          </ScrollAnimation>
        </div>
      </div>

      <div className="container">
        {/* Filters */}
        <div className="filters-section card">
          <div className="filters-grid">
            <input
              type="text"
              name="search"
              placeholder="🔍 Поиск программ..."
              value={filters.search}
              onChange={handleFilterChange}
              className="form-input"
            />

            <select
              name="category"
              value={filters.category}
              onChange={handleFilterChange}
              className="form-input"
            >
              <option value="">Все категории</option>
              {Object.entries(categories).map(([key, value]) => (
                <option key={key} value={key}>{value}</option>
              ))}
            </select>

            <select
              name="status"
              value={filters.status}
              onChange={handleFilterChange}
              className="form-input"
            >
              <option value="">Все статусы</option>
              {Object.entries(statuses).map(([key, value]) => (
                <option key={key} value={key}>{value}</option>
              ))}
            </select>

            <button onClick={clearFilters} className="btn btn-secondary">
              Сбросить
            </button>
          </div>
        </div>

        {/* Programs Grid */}
        {loading ? (
          <div className="flex-center" style={{ padding: '80px 0' }}>
            <div className="spinner"></div>
          </div>
        ) : programs.length === 0 ? (
          <div className="no-results">
            <h3>Программы не найдены</h3>
            <p>Попробуйте изменить параметры фильтрации</p>
          </div>
        ) : (
          <>
            <div className="programs-grid grid grid-3">
              {programs.map((program, index) => (
                <ScrollAnimation
                  key={program.id}
                  animation="slideInUp"
                  delay={index * 100}
                >
                  <Link to={`/programs/${program.id}`} className="program-card-link">
                    <div className="program-card card">
                      <div className="program-header">
                        <span className={`program-status status-${program.status}`}>
                          {statuses[program.status]}
                        </span>
                        <span className="program-category">
                          {categories[program.category]}
                        </span>
                      </div>

                      <h3 className="program-title">{program.title}</h3>

                      <p className="program-description">
                        {program.description.substring(0, 150)}...
                      </p>

                      <div className="program-info">
                        {program.region && (
                          <div className="info-item">
                            <span className="info-icon">📍</span>
                            <span>{program.region}</span>
                          </div>
                        )}

                        {program.budget && (
                          <div className="info-item">
                            <span className="info-icon">💰</span>
                            <span>{formatCurrency(program.budget)}</span>
                          </div>
                        )}

                        {program.target_jobs_created > 0 && (
                          <div className="info-item">
                            <span className="info-icon">💼</span>
                            <span>{program.target_jobs_created} рабочих мест</span>
                          </div>
                        )}
                      </div>

                      <div className="program-footer">
                        <span className="view-more">
                          Подробнее →
                        </span>
                      </div>
                    </div>
                  </Link>
                </ScrollAnimation>
              ))}
            </div>

            {/* Pagination */}
            {pagination.pages > 1 && (
              <div className="pagination">
                <button
                  onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
                  disabled={pagination.page === 1}
                  className="btn btn-secondary"
                >
                  ← Назад
                </button>

                <span className="pagination-info">
                  Страница {pagination.page} из {pagination.pages}
                </span>

                <button
                  onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
                  disabled={pagination.page === pagination.pages}
                  className="btn btn-secondary"
                >
                  Вперед →
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Programs;
