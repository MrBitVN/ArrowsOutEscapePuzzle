import React, { useState, useEffect } from 'react';
import { TRANSLATIONS } from '../utils/i18n';
import { sound } from '../utils/sound';
import { CrownIcon, CoinIcon, ShopIcon, LightbulbIcon, RulerIcon, EraserIcon, MagicWandIcon } from './Icons';

export function VictoryModal({
  currentLang,
  levelNum,
  stars = 3,
  rewardCoins = 30,
  isChallenge = false,
  challengeTier = null,
  onNextLevel,
  onRetry
}) {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;

  return (
    <div className="game-modal-overlay">
      <div className={`game-modal-card victory-card ${isChallenge ? 'challenge-victory-card' : ''}`}>
        <div className="victory-stars-row">
          <span className={`star-item ${stars >= 1 ? 'active' : ''}`}>⭐</span>
          <span className={`star-item big-star ${stars >= 2 ? 'active' : ''}`}>⭐</span>
          <span className={`star-item ${stars >= 3 ? 'active' : ''}`}>⭐</span>
        </div>

        <h2 className="modal-title text-success">{t.victory}</h2>
        <p className="modal-desc">
          {isChallenge
            ? `${challengeTier ? challengeTier.toUpperCase() : ''} ${t.challenge} ${levelNum} ${t.completed}!`
            : `${t.levelCleared} ${levelNum}!`}
        </p>

        {/* Highlighted Gold Coin Reward */}
        <div className={`victory-reward-badge ${isChallenge ? 'gold-glow-reward' : ''}`}>
          <div className="reward-label">
            {isChallenge ? `🏆 ${t.challengeReward}` : `🎁 ${t.stageReward}`}
          </div>
          <div className="reward-amount-row">
            <span className="reward-plus">+{rewardCoins}</span>
            <CoinIcon size={26} />
          </div>
        </div>

        <div className="modal-actions-col">
          <button
            className="modal-cta-btn btn-next-level"
            onClick={() => { sound.playTap(); onNextLevel(); }}
            id="btn-victory-next"
          >
            {t.nextLevel}
          </button>
          <button
            className="modal-cta-btn btn-retry"
            onClick={() => { sound.playTap(); onRetry(); }}
            id="btn-victory-retry"
          >
            {t.retry}
          </button>
        </div>
      </div>
    </div>
  );
}

export function SettingsModal({
  currentLang,
  soundEnabled,
  vibrationEnabled,
  onToggleSound,
  onToggleVibration,
  onChangeLanguage,
  onClose
}) {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;

  return (
    <div className="game-modal-overlay" onClick={onClose}>
      <div className="game-modal-card settings-card" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal-title">{t.settings}</h2>

        <div className="settings-options-list">
          {/* Sound Toggle */}
          <div className="settings-row">
            <span>{t.sound}</span>
            <button
              className={`toggle-switch ${soundEnabled ? 'on' : 'off'}`}
              onClick={() => { sound.playTap(); onToggleSound(); }}
              id="toggle-sound-btn"
            >
              <div className="toggle-thumb" />
            </button>
          </div>

          {/* Vibration Toggle */}
          <div className="settings-row">
            <span>{t.vibration}</span>
            <button
              className={`toggle-switch ${vibrationEnabled ? 'on' : 'off'}`}
              onClick={() => { sound.playTap(); onToggleVibration(); }}
              id="toggle-vibration-btn"
            >
              <div className="toggle-thumb" />
            </button>
          </div>

          {/* Change Language */}
          <button
            className="settings-action-btn"
            onClick={() => { sound.playTap(); onChangeLanguage(); }}
            id="settings-change-lang-btn"
          >
            🌐 {t.changeLanguage}
          </button>
        </div>

        {/* How to play summary */}
        <div className="settings-help-box">
          <h4>{t.howToPlay}</h4>
          <p>{t.howToPlayDesc}</p>
        </div>

        <button
          className="modal-cta-btn btn-close-modal"
          onClick={() => { sound.playTap(); onClose(); }}
          id="settings-close-btn"
        >
          {t.close}
        </button>
      </div>
    </div>
  );
}

export function VipModal({ currentLang, onClose }) {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;

  return (
    <div className="game-modal-overlay" onClick={onClose}>
      <div className="game-modal-card vip-card" onClick={(e) => e.stopPropagation()}>
        <div className="vip-icon-banner">
          <CrownIcon />
        </div>
        <h2 className="modal-title text-gold">{t.vipTitle}</h2>
        <p className="modal-desc">{t.vipDesc}</p>

        <button
          className="modal-cta-btn btn-claim-gold"
          onClick={() => { sound.playPowerUp(); onClose(); }}
          id="vip-claim-btn"
        >
          {t.claim}
        </button>
      </div>
    </div>
  );
}

export function DailyModal({ currentLang, onPlayDaily, onClose }) {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;

  return (
    <div className="game-modal-overlay" onClick={onClose}>
      <div className="game-modal-card daily-card" onClick={(e) => e.stopPropagation()}>
        <span className="daily-calendar-emoji">📅</span>
        <h2 className="modal-title text-daily-title">{t.dailyReward}</h2>
        <p className="modal-desc">{t.dailyDesc}</p>

        <button
          className="modal-cta-btn btn-daily-play"
          onClick={() => { sound.playTap(); onPlayDaily(); }}
          id="daily-play-btn"
        >
          {t.play}
        </button>
      </div>
    </div>
  );
}

// Tool Shop Modal for purchasing support tools with gold coins
export function ToolShopModal({
  currentLang,
  coins = 0,
  toolInventory = { hint: 0, ruler: 0, eraser: 0, wand: 0 },
  onBuyTool,
  onClose,
  focusTool = null
}) {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  const [toastMessage, setToastMessage] = useState(null);

  // Shop item definitions with value-based pricing
  const shopCatalog = [
    {
      id: 'hint',
      name: t.hint,
      desc: t.hintDesc,
      iconComponent: LightbulbIcon,
      accentColor: '#EAB308',
      priceSingle: 50,
      pricePack: 130, // 3-pack (save 20 coins)
      packCount: 3
    },
    {
      id: 'ruler',
      name: t.ruler,
      desc: t.rulerDesc,
      iconComponent: RulerIcon,
      accentColor: '#F59E0B',
      priceSingle: 70,
      pricePack: 180, // 3-pack (save 30 coins)
      packCount: 3
    },
    {
      id: 'eraser',
      name: t.eraser,
      desc: t.eraserDesc,
      iconComponent: EraserIcon,
      accentColor: '#3B82F6',
      priceSingle: 120,
      pricePack: 320, // 3-pack (save 40 coins)
      packCount: 3
    },
    {
      id: 'wand',
      name: t.wand,
      desc: t.wandDesc,
      iconComponent: MagicWandIcon,
      accentColor: '#A855F7',
      priceSingle: 180,
      pricePack: 480, // 3-pack (save 60 coins)
      packCount: 3
    }
  ];

  const handlePurchase = (item, quantity, price) => {
    if (coins < price) {
      sound.playArrowBlocked();
      setToastMessage({
        type: 'error',
        text: t.notEnoughCoins
      });
      setTimeout(() => setToastMessage(null), 3000);
      return;
    }

    sound.playPowerUp();
    onBuyTool(item.id, quantity, price);
    setToastMessage({
      type: 'success',
      text: `+${quantity} ${item.name}! ${t.purchaseSuccess}`
    });
    setTimeout(() => setToastMessage(null), 2500);
  };

  return (
    <div className="game-modal-overlay" onClick={onClose}>
      <div className="game-modal-card shop-card" onClick={(e) => e.stopPropagation()}>
        {/* Shop Header */}
        <div className="shop-header-row">
          <div className="shop-title-wrap">
            <span className="shop-header-icon">🛍️</span>
            <div>
              <h2 className="shop-title">{t.shopTitle}</h2>
              <p className="shop-subtitle">{t.shopDesc}</p>
            </div>
          </div>

          <button
            className="round-top-btn shop-close-btn"
            onClick={() => { sound.playTap(); onClose(); }}
            aria-label="Close Shop"
            id="shop-close-btn"
          >
            ✕
          </button>
        </div>

        {/* Coin Balance Pill in Shop */}
        <div className="shop-balance-banner">
          <span className="balance-label">{t.coins}:</span>
          <div className="balance-value-pill">
            <CoinIcon size={24} />
            <span className="balance-number">{coins}</span>
          </div>
        </div>

        {/* Toast Feedback */}
        {toastMessage && (
          <div className={`shop-toast ${toastMessage.type === 'error' ? 'toast-error' : 'toast-success'}`}>
            <span>{toastMessage.text}</span>
          </div>
        )}

        {/* 4 Shop Items Grid */}
        <div className="shop-items-scroll">
          <div className="shop-items-list">
            {shopCatalog.map((item) => {
              const isFocused = focusTool === item.id;
              const currentOwned = toolInventory[item.id] || 0;
              const IconComp = item.iconComponent;

              return (
                <div
                  key={item.id}
                  className={`shop-item-card ${isFocused ? 'focused-item' : ''}`}
                >
                  <div className="shop-item-left">
                    <div className="shop-item-icon-box" style={{ borderColor: item.accentColor }}>
                      <IconComp />
                    </div>
                    <div className="shop-item-text">
                      <div className="shop-item-name-row">
                        <span className="shop-item-name">{item.name}</span>
                        <span className="shop-owned-tag">{t.owned}: <strong>{currentOwned}</strong></span>
                      </div>
                      <p className="shop-item-desc">{item.desc}</p>
                    </div>
                  </div>

                  {/* Buy Buttons */}
                  <div className="shop-item-buy-actions">
                    {/* Buy 1 */}
                    <button
                      className="shop-buy-btn buy-single"
                      onClick={() => handlePurchase(item, 1, item.priceSingle)}
                      id={`buy-1-${item.id}`}
                    >
                      <span className="buy-qty">x1</span>
                      <div className="buy-price">
                        <CoinIcon size={16} />
                        <span>{item.priceSingle}</span>
                      </div>
                    </button>

                    {/* Buy 3 (Save) */}
                    <button
                      className="shop-buy-btn buy-pack"
                      onClick={() => handlePurchase(item, item.packCount, item.pricePack)}
                      id={`buy-pack-${item.id}`}
                    >
                      <span className="buy-badge-discount">{t.save}</span>
                      <span className="buy-qty">x{item.packCount}</span>
                      <div className="buy-price">
                        <CoinIcon size={16} />
                        <span>{item.pricePack}</span>
                      </div>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Challenge Tip Footer */}
        <div className="shop-footer-tip">
          <span>💡 <em>{t.shopDesc}</em></span>
        </div>
      </div>
    </div>
  );
}
