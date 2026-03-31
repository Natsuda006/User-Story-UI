import React from 'react'
import { useTranslation } from 'react-i18next'
import { 
  Zap, 
  Type, 
  Save, 
  CheckCircle2, 
  RefreshCcw,
  Upload
} from 'lucide-react'

const Toolbar = ({ onSave, status }) => {
  const { t } = useTranslation()

  return (
    <header className="toolbar glass-morphism">
      <div className="status-indicator">
        {status === 'กำลังบันทึก...' ? (
          <RefreshCcw size={14} className="spin" />
        ) : (
          <CheckCircle2 size={14} className="success" />
        )}
        <span>{status === 'กำลังบันทึก...' ? t('common.saving') : t('common.saved')}</span>
      </div>

      <div className="action-group">
        <button className="tool-btn" title="Import Document">
          <Upload size={18} />
          <span>{t('common.import')}</span>
        </button>
        <button className="tool-btn pro-feature" title="Auto Correct">
          <Zap size={18} />
          <span>{t('common.pro')}</span>
        </button>
        <button className="tool-btn pro-feature" title="Tone Adjustment">
          <Type size={18} />
          <span>{t('common.pro')}</span>
        </button>
      </div>

      <div className="save-group">
        <button className="save-btn" onClick={onSave}>
          <Save size={18} />
          <span>{t('common.save')}</span>
        </button>
      </div>

      <style jsx>{`
        .toolbar {
          height: 72px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 24px;
          border-bottom: 1px solid var(--border);
          flex-shrink: 0;
        }

        .status-indicator {
          display: flex;
          align-items: center;
          gap: 12px;
          color: var(--text-muted);
          font-size: 13px;
        }

        .action-group {
          display: flex;
          gap: 12px;
        }

        .tool-btn {
          background: white;
          color: var(--text-main);
          padding: 10px 18px;
          border-radius: 10px;
          font-size: 14px;
          border: 1px solid var(--border);
        }

        .tool-btn:hover {
          background: var(--bg-dark);
          border-color: var(--text-muted);
        }

        .pro-feature {
          border-color: var(--primary);
          color: var(--primary);
        }

        .pro-feature:hover {
          background: rgba(99, 102, 241, 0.1);
        }

        .save-btn {
          background: var(--primary);
          color: white;
          padding: 10px 24px;
          border-radius: 10px;
          font-weight: 600;
        }

        .save-btn:hover {
          background: var(--primary-hover);
        }

        .spin {
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .success { color: var(--success); }
      `}</style>
    </header>
  )
}

export default Toolbar
