import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProgramById } from '../data/programsData';
import { useAuth } from '../context/AuthContext';
import ScrollAnimation from '../components/ScrollAnimation';
import './ProgramDetail.css';

const ProgramDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [program, setProgram] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [commentText, setCommentText] = useState('');

  useEffect(() => {
    // Use hardcoded data
    const foundProgram = getProgramById(id);
    if (foundProgram) {
      setProgram(foundProgram);
      // Mock comments for demonstration
      setComments([
        { id: 1, comment: 'Отличная инициатива!', user: { full_name: 'Администратор' }, created_at: '2025-01-15' }
      ]);
    } else {
      navigate('/programs');
    }
    setLoading(false);
  }, [id, navigate]);

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    // Mock comment submission
    const newComment = {
      id: comments.length + 1,
      comment: commentText,
      user: { full_name: user?.full_name || 'Пользователь' },
      created_at: new Date().toISOString().split('T')[0]
    };
    setComments([...comments, newComment]);
    setCommentText('');
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Не указано';
    return new Date(dateString).toLocaleDateString('ru-RU', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatCurrency = (amount) => {
    if (!amount) return '0';
    return new Intl.NumberFormat('ru-RU').format(amount) + ' UZS';
  };

  if (loading) {
    return (
      <div className="flex-center" style={{ minHeight: '100vh', paddingTop: '80px' }}>
        <div className="spinner"></div>
      </div>
    );
  }

  if (!program) {
    return null;
  }

  return (
    <div className="program-detail-page">
      <div className="program-detail-hero">
        <div className="container">
          <ScrollAnimation animation="slideInUp">
            <button onClick={() => navigate('/programs')} className="back-button">
              ← Назад к программам
            </button>
            <h1 className="detail-title">{program.title}</h1>
            <div className="detail-meta">
              <span className={`status-badge status-${program.status}`}>
                {program.status}
              </span>
              <span className="category-badge">{program.category}</span>
              {program.region && <span className="region-badge">📍 {program.region}</span>}
            </div>
          </ScrollAnimation>
        </div>
      </div>

      <div className="container">
        <div className="detail-content">
          <div className="detail-main">
            <ScrollAnimation animation="slideInLeft">
              <div className="card detail-section">
                <h2>Описание программы</h2>
                <p className="detail-description">{program.description}</p>
              </div>
            </ScrollAnimation>

            {program.objectives && (
              <ScrollAnimation animation="slideInLeft" delay={100}>
                <div className="card detail-section">
                  <h2>Цели программы</h2>
                  <p>{program.objectives}</p>
                </div>
              </ScrollAnimation>
            )}

            {program.expected_outcomes && (
              <ScrollAnimation animation="slideInLeft" delay={200}>
                <div className="card detail-section">
                  <h2>Ожидаемые результаты</h2>
                  <p>{program.expected_outcomes}</p>
                </div>
              </ScrollAnimation>
            )}

            {program.implementing_agency && (
              <ScrollAnimation animation="slideInLeft" delay={300}>
                <div className="card detail-section">
                  <h2>Реализующая организация</h2>
                  <p>{program.implementing_agency}</p>
                </div>
              </ScrollAnimation>
            )}

            {/* Comments Section */}
            <ScrollAnimation animation="slideInLeft" delay={400}>
              <div className="card detail-section comments-section">
                <h2>Комментарии ({comments.length})</h2>

                {user && (
                  <form onSubmit={handleCommentSubmit} className="comment-form">
                    <textarea
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      placeholder="Оставьте ваш комментарий..."
                      className="form-input comment-textarea"
                      rows="4"
                      required
                    />
                    <button
                      type="submit"
                      className="btn btn-primary"
                    >
                      Отправить комментарий
                    </button>
                  </form>
                )}

                <div className="comments-list">
                  {comments.length === 0 ? (
                    <p className="no-comments">Пока нет комментариев. Будьте первым!</p>
                  ) : (
                    comments.map((comment) => (
                      <div key={comment.id} className="comment-item">
                        <div className="comment-header">
                          <span className="comment-author">
                            {comment.full_name || comment.username}
                          </span>
                          <span className="comment-date">
                            {formatDate(comment.created_at)}
                          </span>
                        </div>
                        <p className="comment-text">{comment.comment}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </ScrollAnimation>
          </div>

          <div className="detail-sidebar">
            <ScrollAnimation animation="slideInRight">
              <div className="card sidebar-card">
                <h3>Основная информация</h3>
                <div className="info-grid">
                  <div className="info-row">
                    <span className="info-label">Начало:</span>
                    <span className="info-value">{formatDate(program.start_date)}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Окончание:</span>
                    <span className="info-value">{formatDate(program.end_date)}</span>
                  </div>
                  {program.district && (
                    <div className="info-row">
                      <span className="info-label">Район:</span>
                      <span className="info-value">{program.district}</span>
                    </div>
                  )}
                </div>
              </div>
            </ScrollAnimation>

            <ScrollAnimation animation="slideInRight" delay={100}>
              <div className="card sidebar-card">
                <h3>Финансовые показатели</h3>
                <div className="info-grid">
                  {program.budget && (
                    <div className="info-row">
                      <span className="info-label">Бюджет:</span>
                      <span className="info-value highlight">{formatCurrency(program.budget)}</span>
                    </div>
                  )}
                  {program.budget_spent > 0 && (
                    <div className="info-row">
                      <span className="info-label">Использовано:</span>
                      <span className="info-value">{formatCurrency(program.budget_spent)}</span>
                    </div>
                  )}
                </div>
              </div>
            </ScrollAnimation>

            <ScrollAnimation animation="slideInRight" delay={200}>
              <div className="card sidebar-card">
                <h3>Целевые показатели</h3>
                <div className="info-grid">
                  {program.target_jobs_created > 0 && (
                    <div className="info-row">
                      <span className="info-label">Рабочие места:</span>
                      <span className="info-value">{program.target_jobs_created}</span>
                    </div>
                  )}
                  {program.target_population_affected > 0 && (
                    <div className="info-row">
                      <span className="info-label">Охват населения:</span>
                      <span className="info-value">{program.target_population_affected.toLocaleString()}</span>
                    </div>
                  )}
                  {program.expected_gdp_growth && (
                    <div className="info-row">
                      <span className="info-label">Рост ВВП:</span>
                      <span className="info-value highlight">{program.expected_gdp_growth}%</span>
                    </div>
                  )}
                  {program.expected_poverty_reduction && (
                    <div className="info-row">
                      <span className="info-label">Снижение бедности:</span>
                      <span className="info-value highlight">{program.expected_poverty_reduction}%</span>
                    </div>
                  )}
                </div>
              </div>
            </ScrollAnimation>

            {program.official_document_url && (
              <ScrollAnimation animation="slideInRight" delay={300}>
                <div className="card sidebar-card">
                  <a
                    href={program.official_document_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-block"
                  >
                    📄 Официальный документ
                  </a>
                </div>
              </ScrollAnimation>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgramDetail;
