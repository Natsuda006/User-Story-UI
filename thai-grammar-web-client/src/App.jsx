import React, { useState } from 'react'
import './App.css'
import Sidebar from './components/layout/Sidebar'
import MainEditor from './components/editor/MainEditor'
import DocLibrary from './components/library/DocLibrary'
import QuotaDashboard from './components/dashboard/QuotaDashboard'
import Settings from './components/settings/Settings'

function App() {
  const [activeTab, setActiveTab] = useState('editor')
  const [content, setContent] = useState('')

  const renderContent = () => {
    switch (activeTab) {
      case 'editor':
        return <MainEditor content={content} setContent={setContent} />
      case 'library':
        return <DocLibrary />
      case 'dashboard':
        return <QuotaDashboard />
      case 'settings':
        return <Settings />
      default:
        return <MainEditor content={content} setContent={setContent} />
    }
  }

  return (
    <div className="app-layout">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="main-content">
        {renderContent()}
      </main>
    </div>
  )
}

export default App
