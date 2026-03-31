import React from 'react'

const Sidebar = ({ activeTab, setActiveTab }) => {
  return (
    <header className="top-navbar">
      <div className="logo-section">
        <span className="logo-main">T-Check.</span>
        <span className="logo-sub">| App</span>
      </div>

      <nav className="nav-links">
        <button 
          className={activeTab === 'editor' ? 'active' : ''} 
          onClick={() => setActiveTab('editor')}
        >
          ตรวจสอบเอกสาร
        </button>
        <button 
          className={activeTab === 'library' || activeTab === 'dashboard' ? 'active' : ''} 
          onClick={() => setActiveTab('dashboard')}
        >
          แดชบอร์ด
        </button>
        <button 
          className={activeTab === 'settings' ? 'active' : ''} 
          onClick={() => setActiveTab('settings')}
        >
          การตั้งค่า
        </button>
      </nav>

      <div className="profile-section">
        <div className="avatar">พ</div>
      </div>

      <style jsx>{`
        .top-navbar {
          height: 56px;
          border-bottom: 1px solid #e2e8f0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 24px;
          background-color: #f8fafc;
          flex-shrink: 0;
        }

        .logo-section {
          font-size: 20px;
          font-family: 'Outfit', sans-serif;
          font-weight: 900;
          display: flex;
          align-items: center;
        }

        .logo-main {
          color: #4338ca;
        }

        .logo-sub {
          color: #94a3b8;
          margin-left: 8px;
          font-family: 'Inter', sans-serif;
          font-weight: 400;
          font-size: 14px;
        }

        .nav-links {
          display: flex;
          gap: 32px;
          font-size: 14px;
          font-weight: 700;
          color: #475569;
          height: 100%;
        }

        .nav-links button {
          background: none;
          padding: 16px 0 13px 0;
          color: inherit;
          font-weight: inherit;
          border-bottom: 3px solid transparent;
          border-radius: 0;
          font-family: 'Inter', sans-serif;
        }

        .nav-links button:hover {
          color: #4338ca;
        }

        .nav-links button.active {
          color: #4338ca;
          border-bottom-color: #4f46e5;
        }

        .profile-section {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background-color: #4f46e5;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 700;
          font-size: 12px;
          box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
        }
      `}</style>
    </header>
  )
}

export default Sidebar
