import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { 
  Plus, 
  Search, 
  MoreVertical, 
  ExternalLink,
  Trash2,
  Clock
} from 'lucide-react'

const DocLibrary = () => {
  const { t } = useTranslation()
  const [search, setSearch] = useState('')
  const [docs, setDocs] = useState([
    { id: 1, title: 'บทความโปรเจ็ค T-Check', date: '28 มี.ค. 2569', size: '1.2 KB' },
    { id: 2, title: 'จดหมายทางการลาพักร้อน', date: '25 มี.ค. 2569', size: '0.8 KB' },
    { id: 3, title: 'Draft-บล็อกส่วนตัว', date: '20 มี.ค. 2569', size: '4.5 KB' },
  ])

  return (
    <div className="library-view">
      <header className="library-header">
        <h1 className="title">{t('library.title')}</h1>
        <button className="new-doc-btn">
          <Plus size={18} />
          <span>{t('library.newDoc')}</span>
        </button>
      </header>

      <div className="filter-bar glass-morphism">
        <div className="search-wrapper">
          <Search size={18} className="search-icon" />
          <input 
            type="text" 
            placeholder={t('library.search')} 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="doc-grid">
        {docs.filter(d => d.title.includes(search)).map((doc) => (
          <div key={doc.id} className="doc-card glass-morphism">
            <div className="doc-header">
              <div className="doc-icon">T</div>
              <button className="more-btn"><MoreVertical size={16} /></button>
            </div>
            <div className="doc-body">
              <h3 className="doc-title">{doc.title}</h3>
              <div className="doc-footer">
                <div className="doc-info">
                  <Clock size={12} />
                  <span>{doc.date}</span>
                </div>
                <span className="doc-size">{doc.size}</span>
              </div>
            </div>
            <div className="card-actions">
              <button className="primary-action"><ExternalLink size={16} /> {t('common.open')}</button>
              <button className="danger-action"><Trash2 size={16} /> {t('common.delete')}</button>
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .library-view {
          padding: 40px;
          animation: slideIn 0.4s ease-out;
        }

        .library-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 32px;
        }

        .title {
          font-size: 32px;
          font-weight: 700;
        }

        .new-doc-btn {
          background: var(--primary);
          color: white;
          padding: 12px 24px;
          border-radius: 12px;
          font-weight: 600;
        }

        .filter-bar {
          padding: 16px;
          border-radius: 16px;
          margin-bottom: 32px;
        }

        .search-wrapper {
          display: flex;
          align-items: center;
          gap: 12px;
          background: rgba(255, 255, 255, 0.05);
          padding: 10px 16px;
          border-radius: 8px;
          max-width: 400px;
        }

        .search-wrapper input {
          background: transparent;
          border: none;
          color: white;
          outline: none;
          width: 100%;
        }

        .doc-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 24px;
        }

        .doc-card {
          padding: 24px;
          border-radius: 20px;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .doc-card:hover {
          transform: translateY(-8px);
          border-color: var(--primary);
        }

        .doc-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 20px;
        }

        .doc-icon {
          width: 40px;
          height: 40px;
          background: var(--border);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          color: var(--primary);
        }

        .doc-title {
          font-size: 18px;
          margin-bottom: 8px;
        }

        .doc-footer {
          display: flex;
          justify-content: space-between;
          font-size: 12px;
          color: var(--text-muted);
          margin-bottom: 20px;
        }

        .doc-info {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .card-actions {
          display: flex;
          gap: 12px;
          border-top: 1px solid var(--border);
          padding-top: 16px;
        }

        .primary-action {
          flex: 1;
          justify-content: center;
          background: rgba(99, 102, 241, 0.1);
          color: var(--primary);
          padding: 8px;
          border-radius: 8px;
        }

        .danger-action {
          color: var(--text-muted);
          background: transparent;
        }

        .danger-action:hover {
          color: var(--error);
        }

        @keyframes slideIn {
          from { opacity: 0; transform: translateX(20px); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </div>
  )
}

export default DocLibrary
