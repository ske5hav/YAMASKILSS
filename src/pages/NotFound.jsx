

import React from 'react';
import { useNavigate } from 'react-router-dom';

import {
  AlertTriangle,
  ArrowLeft,
  Home,
  LayoutDashboard
} from 'lucide-react';

import './NotFound.css';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="not-found-page">

      <div className="not-found-content">

        {/* ERP Logo */}
        <div className="not-found-logo">
          <span>YaMa</span>
          <strong>Skill</strong>
        </div>

        {/* Error Icon */}
        <div className="not-found-icon">
          <AlertTriangle size={45} />
        </div>

        {/* Error Code */}
        <h1>404</h1>

        <h2>Page Not Found</h2>

        <p>
          The page you're looking for doesn't exist, may have been moved,
          or the URL may be incorrect. Please check the URL or return
          to the production dashboard.
        </p>

        {/* Error Details */}
        <div className="not-found-info">
          <span>ERROR CODE</span>
          <strong>404 - PAGE NOT FOUND</strong>
        </div>

        {/* Navigation Actions */}
        <div className="not-found-actions">

          <button
            className="not-found-primary-btn"
            onClick={() => navigate('/dashboard')}
          >
            <LayoutDashboard size={17} />
            Go to Dashboard
          </button>

          <button
            className="not-found-secondary-btn"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft size={17} />
            Go Back
          </button>

        </div>

        {/* ERP Footer */}
        <div className="not-found-footer">
          <Home size={14} />
          YaMaSkill Garment Manufacturing ERP
        </div>

      </div>

    </div>
  );
};

export default NotFound;
