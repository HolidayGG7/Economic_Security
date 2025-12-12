import React from 'react';
import { useAuth } from '../context/AuthContext';
import ScrollAnimation from '../components/ScrollAnimation';
import './Profile.css';

const Profile = () => {
  const { user } = useAuth();

  if (!user) return null;

  const formatDate = (dateString) => {
    if (!dateString) return 'Не указано';
    return new Date(dateString).toLocaleDateString('ru-RU', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="profile-page">
      <div className="profile-hero">
        <div className="container">
          <ScrollAnimation animation="slideInUp">
            <h1>Профиль пользователя</h1>
          </ScrollAnimation>
        </div>
      </div>

      <div className="container">
        <div className="profile-content">
          <ScrollAnimation animation="slideInLeft">
            <div className="card profile-card">
              <div className="profile-avatar">
                <div className="avatar-circle">
                  {user.username.charAt(0).toUpperCase()}
                </div>
              </div>

              <h2>{user.fullName || user.username}</h2>
              <p className="user-role">{user.role === 'admin' ? 'Администратор' : 'Пользователь'}</p>

              <div className="profile-info-grid">
                <div className="info-item">
                  <span className="info-label">Имя пользователя:</span>
                  <span className="info-value">{user.username}</span>
                </div>

                <div className="info-item">
                  <span className="info-label">Email:</span>
                  <span className="info-value">{user.email}</span>
                </div>

                {user.fullName && (
                  <div className="info-item">
                    <span className="info-label">Полное имя:</span>
                    <span className="info-value">{user.fullName}</span>
                  </div>
                )}

                <div className="info-item">
                  <span className="info-label">Дата регистрации:</span>
                  <span className="info-value">{formatDate(user.createdAt)}</span>
                </div>

                {user.lastLogin && (
                  <div className="info-item">
                    <span className="info-label">Последний вход:</span>
                    <span className="info-value">{formatDate(user.lastLogin)}</span>
                  </div>
                )}
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </div>
  );
};

export default Profile;
