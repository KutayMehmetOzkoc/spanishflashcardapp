import React from 'react';
import { Word } from '../../utils/types';

interface Props {
  kelimeler: Word[];
  geriDon: () => void;
}

const WordList: React.FC<Props> = ({ kelimeler, geriDon }) => {
  return (
    <div className="list-wrapper">
      {/* Üst Navigasyon Alanı */}
      <div className="list-header">
        <button onClick={geriDon} className="back-arrow-btn">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
        </button>
        <div className="header-text">
          <h2 className="list-title">Koleksiyonum</h2>
          <span className="word-count-badge">{kelimeler.length} Kelime</span>
        </div>
      </div>

      <div className="word-list-container">
        {kelimeler.map((k) => (
          <div key={k.id} className="word-card">
            <div className="word-info">
              <span className="word-isp">{k.ispanyolca}</span>
              <span className="word-tr">{k.turkce}</span>
            </div>
            
            <div className="word-stats">
              <div className="stat-item">
                <span className="stat-label">D</span>
                <span className="stat-value up">{k.dogru}</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <span className="stat-label">Y</span>
                <span className="stat-value down">{k.yanlis}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WordList;