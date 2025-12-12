import React, { useState, useEffect } from 'react';
import { programsAPI } from '../utils/api';
import ScrollAnimation from '../components/ScrollAnimation';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'industrial_development',
    status: 'planned',
    region: '',
    district: '',
    budget: '',
    startDate: '',
    endDate: '',
    targetJobsCreated: '',
    targetPopulationAffected: '',
    expectedGdpGrowth: '',
    expectedPovertyReduction: '',
    implementingAgency: '',
    objectives: '',
    expectedOutcomes: '',
    officialDocumentUrl: '',
    isPublished: false
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await programsAPI.getStatistics();
      setStats(response.data.statistics);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await programsAPI.create(formData);
      alert('Программа создана успешно!');
      setShowCreateForm(false);
      setFormData({
        title: '',
        description: '',
        category: 'industrial_development',
        status: 'planned',
        region: '',
        district: '',
        budget: '',
        startDate: '',
        endDate: '',
        targetJobsCreated: '',
        targetPopulationAffected: '',
        expectedGdpGrowth: '',
        expectedPovertyReduction: '',
        implementingAgency: '',
        objectives: '',
        expectedOutcomes: '',
        officialDocumentUrl: '',
        isPublished: false
      });
      fetchStats();
    } catch (error) {
      alert('Ошибка при создании программы: ' + (error.response?.data?.message || error.message));
    }
  };

  if (loading) {
    return (
      <div className="flex-center" style={{ minHeight: '100vh', paddingTop: '80px' }}>
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <div className="admin-hero">
        <div className="container">
          <ScrollAnimation animation="slideInUp">
            <h1>Панель администратора</h1>
            <p>Управление программами развития</p>
          </ScrollAnimation>
        </div>
      </div>

      <div className="container">
        {/* Statistics */}
        {stats && (
          <div className="admin-stats grid grid-4">
            <ScrollAnimation animation="slideInUp" delay={100}>
              <div className="card stat-card">
                <div className="stat-icon">📋</div>
                <div className="stat-number">{stats.overall.total_programs}</div>
                <div className="stat-label">Всего программ</div>
              </div>
            </ScrollAnimation>

            <ScrollAnimation animation="slideInUp" delay={200}>
              <div className="card stat-card">
                <div className="stat-icon">🚀</div>
                <div className="stat-number">{stats.overall.in_progress_programs}</div>
                <div className="stat-label">В процессе</div>
              </div>
            </ScrollAnimation>

            <ScrollAnimation animation="slideInUp" delay={300}>
              <div className="card stat-card">
                <div className="stat-icon">✅</div>
                <div className="stat-number">{stats.overall.completed_programs}</div>
                <div className="stat-label">Завершено</div>
              </div>
            </ScrollAnimation>

            <ScrollAnimation animation="slideInUp" delay={400}>
              <div className="card stat-card">
                <div className="stat-icon">📅</div>
                <div className="stat-number">{stats.overall.planned_programs}</div>
                <div className="stat-label">Запланировано</div>
              </div>
            </ScrollAnimation>
          </div>
        )}

        {/* Create Button */}
        <ScrollAnimation animation="slideInUp">
          <div className="admin-actions">
            <button
              onClick={() => setShowCreateForm(!showCreateForm)}
              className="btn btn-primary"
            >
              {showCreateForm ? 'Отменить' : '+ Создать программу'}
            </button>
          </div>
        </ScrollAnimation>

        {/* Create Form */}
        {showCreateForm && (
          <ScrollAnimation animation="slideInUp">
            <div className="card create-form-card">
              <h2>Создание новой программы</h2>
              <form onSubmit={handleSubmit} className="create-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Название *</label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      required
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Описание *</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    required
                    rows="4"
                    className="form-input"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Категория</label>
                    <select name="category" value={formData.category} onChange={handleChange} className="form-input">
                      <option value="industrial_development">Промышленность</option>
                      <option value="agricultural_development">Сельское хозяйство</option>
                      <option value="infrastructure">Инфраструктура</option>
                      <option value="employment">Занятость</option>
                      <option value="green_economy">Зеленая экономика</option>
                      <option value="digital_economy">Цифровая экономика</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Статус</label>
                    <select name="status" value={formData.status} onChange={handleChange} className="form-input">
                      <option value="planned">Запланировано</option>
                      <option value="in_progress">В процессе</option>
                      <option value="completed">Завершено</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Регион</label>
                    <input
                      type="text"
                      name="region"
                      value={formData.region}
                      onChange={handleChange}
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label>Район</label>
                    <input
                      type="text"
                      name="district"
                      value={formData.district}
                      onChange={handleChange}
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Бюджет (UZS)</label>
                    <input
                      type="number"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label>Целевые рабочие места</label>
                    <input
                      type="number"
                      name="targetJobsCreated"
                      value={formData.targetJobsCreated}
                      onChange={handleChange}
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Дата начала</label>
                    <input
                      type="date"
                      name="startDate"
                      value={formData.startDate}
                      onChange={handleChange}
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label>Дата окончания</label>
                    <input
                      type="date"
                      name="endDate"
                      value={formData.endDate}
                      onChange={handleChange}
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Реализующее ведомство</label>
                  <input
                    type="text"
                    name="implementingAgency"
                    value={formData.implementingAgency}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label>Цели</label>
                  <textarea
                    name="objectives"
                    value={formData.objectives}
                    onChange={handleChange}
                    rows="3"
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label>Ожидаемые результаты</label>
                  <textarea
                    name="expectedOutcomes"
                    value={formData.expectedOutcomes}
                    onChange={handleChange}
                    rows="3"
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label>Ссылка на официальный документ</label>
                  <input
                    type="url"
                    name="officialDocumentUrl"
                    value={formData.officialDocumentUrl}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>

                <div className="form-group checkbox-group">
                  <label>
                    <input
                      type="checkbox"
                      name="isPublished"
                      checked={formData.isPublished}
                      onChange={handleChange}
                    />
                    <span>Опубликовать программу</span>
                  </label>
                </div>

                <button type="submit" className="btn btn-primary btn-block">
                  Создать программу
                </button>
              </form>
            </div>
          </ScrollAnimation>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
