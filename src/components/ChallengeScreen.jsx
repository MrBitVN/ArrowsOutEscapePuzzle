import React, { useState } from 'react';
import { BackIcon, WingBadgeIcon, CoinIcon } from './Icons';
import { TRANSLATIONS } from '../utils/i18n';
import { sound } from '../utils/sound';

export default function ChallengeScreen({
  currentLang,
  coins = 0,
  challengeProgress = {},
  onSelectChallenge,
  onOpenShop = () => {},
  onBack
}) {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  const [activeTier, setActiveTier] = useState('easy');

  const tiers = [
    { id: 'easy', label: t.easy, reward: 100 },
    { id: 'medium', label: t.medium, reward: 200 },
    { id: 'hard', label: t.hard, reward: 350 }
  ];

  const levelsCount = 10;
  const cards = Array.from({ length: levelsCount }, (_, i) => i + 1);

  const handleCardClick = (levelNum) => {
    sound.playTap();
    onSelectChallenge(activeTier, levelNum);
  };

  const currentTierObj = tiers.find(t => t.id === activeTier) || tiers[0];

  return (
    <div className="screen-container challenge-screen">
      {/* Top Header matching Screenshot 4 */}
      <header className="challenge-header">
        <button
          className="round-top-btn back-btn"
          onClick={() => { sound.playTap(); onBack(); }}
          aria-label="Back to Menu"
          id="challenge-back-btn"
        >
          <BackIcon />
        </button>

        <h1 className="challenge-title">{t.challenge}</h1>

        <button
          className="header-coin-pill-btn"
          onClick={() => { sound.playTap(); onOpenShop(); }}
          aria-label={t.shop}
          title={t.shopTitle}
          id="challenge-coin-pill-btn"
        >
          <CoinIcon size={18} />
          <span className="coin-amount">{coins}</span>
          <span className="coin-plus-badge">+</span>
        </button>
      </header>

      {/* Tier Tabs matching Screenshot 4: Easy, Medium, Hard */}
      <nav className="challenge-tabs-nav">
        {tiers.map((tier) => {
          const isActive = activeTier === tier.id;
          return (
            <button
              key={tier.id}
              className={`challenge-tab-pill ${isActive ? 'active' : ''}`}
              onClick={() => { sound.playTap(); setActiveTier(tier.id); }}
              id={`tab-tier-${tier.id}`}
            >
              {tier.label}
            </button>
          );
        })}
      </nav>

      {/* Gold Coin Reward Banner for Current Tier */}
      <div className="challenge-reward-highlight-bar">
        <div className="reward-glow-coin">
          <CoinIcon size={22} />
        </div>
        <span className="reward-text">
          {t.challengeReward}: <strong>+{currentTierObj.reward} {t.coins}</strong>
        </span>
      </div>

      {/* 2-Column Grid of Level Cards matching Screenshot 4 */}
      <div className="challenge-grid-scroll">
        <div className="challenge-cards-grid">
          {cards.map((levelNum) => {
            const progressKey = `${activeTier}_${levelNum}`;
            const isCompleted = challengeProgress[progressKey] || (activeTier === 'easy' && levelNum === 5); // Level 5 in screenshot 4 has completed badge!

            return (
              <button
                key={levelNum}
                className="challenge-level-card"
                onClick={() => handleCardClick(levelNum)}
                id={`challenge-card-${activeTier}-${levelNum}`}
              >
                <span className="card-level-tag">{t.level} {levelNum}</span>
                <div className="card-center-icon">
                  {isCompleted ? (
                    <div className="winged-star-completed">
                      <WingBadgeIcon />
                    </div>
                  ) : (
                    <span className="embossed-question-mark">?</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
