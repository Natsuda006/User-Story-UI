import React from 'react'
import { useTranslation } from 'react-i18next'
import { 
  User, 
  Lock, 
  Trash2, 
  ChevronRight,
  ShieldCheck
} from 'lucide-react'

const Settings = () => {
  const { t } = useTranslation()

  return (
    <div className="settings-view">
      <h1 className="title">{t('settings.title')}</h1>

      <div className="settings-sections">
        <div className="setting-card glass-morphism">
          <div className="card-header">
            <h3>{t('settings.profile')}</h3>
            <button className="edit-btn">{t('common.edit')}</button>
          </div>
          <div className="profile-row">
            <div className="avatarLarge">JD</div>
            <div className="info">
              <p className="label">{t('settings.email')}</p>
              <p className="value">john.doe@example.com</p>
            </div>
          </div>
        </div>

        <div className="setting-card glass-morphism">
          <h3>{t('settings.security')}</h3>
          <div className="action-list">
            <button className="action-item">
              <div className="icon"><Lock size={18} /></div>
              <span>{t('settings.changePassword')}</span>
              <ChevronRight size={18} className="arrow" />
            </button>
            <button className="action-item">
              <div className="icon"><ShieldCheck size={18} /></div>
              <span>{t('settings.twoFactor')}</span>
              <ChevronRight size={18} className="arrow" />
            </button>
          </div>
        </div>

        <div className="danger-zone glass-morphism">
          <h3>{t('settings.dangerZone')}</h3>
          <p className="desc">{t('settings.deleteDesc')}</p>
          <button className="delete-acc-btn" onClick={() => confirm(t('settings.deleteConfirm'))}>
            <Trash2 size={18} />
            <span>{t('settings.deleteBtn')}</span>
          </button>
        </div>
      </div>

      <style jsx>{`
        .settings-view {
          padding: 40px;
          max-width: 800px;
          margin: 0 auto;
          animation: fadeIn 0.4s ease-out;
        }

        .title { margin-bottom: 32px; }

        .settings-sections {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .setting-card {
          padding: 32px;
          border-radius: 20px;
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
        }

        .edit-btn {
          color: var(--primary);
          background: transparent;
          font-weight: 500;
        }

        .profile-row {
          display: flex;
          align-items: center;
          gap: 24px;
        }

        .avatarLarge {
          width: 64px;
          height: 64px;
          background: var(--primary);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          font-weight: 700;
          color: white;
        }

        .label { font-size: 13px; color: var(--text-muted); margin-bottom: 4px; }
        .value { font-size: 16px; font-weight: 500; }

        .action-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-top: 16px;
        }

        .action-item {
          width: 100%;
          padding: 16px;
          background: rgba(255, 255, 255, 0.03);
          border-radius: 12px;
          display: flex;
          align-items: center;
          gap: 16px;
          color: var(--text-main);
        }

        .action-item:hover {
          background: rgba(255, 255, 255, 0.08);
        }

        .action-item .arrow { margin-left: auto; color: var(--text-muted); }

        .danger-zone {
          padding: 32px;
          border-radius: 20px;
          border: 1px solid rgba(239, 68, 68, 0.2);
        }

        .danger-zone h3 { color: var(--error); margin-bottom: 8px; }
        .desc { font-size: 14px; color: var(--text-muted); margin-bottom: 24px; }

        .delete-acc-btn {
          background: rgba(239, 68, 68, 0.1);
          color: var(--error);
          padding: 12px 24px;
          border-radius: 12px;
          font-weight: 600;
        }

        .delete-acc-btn:hover {
          background: var(--error);
          color: white;
        }
      `}</style>
    </div>
  )
}

export default Settings
