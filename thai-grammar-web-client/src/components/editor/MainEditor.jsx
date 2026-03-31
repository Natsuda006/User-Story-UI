import React, { useState } from 'react'

const MainEditor = ({ content, setContent }) => {
  const [highlights, setHighlights] = useState([])

  const simulateCheck = () => {
    setHighlights([
      { original: "รวดเร้ว", suggested: "รวดเร็ว", reason: "คำที่ถูกต้องใช้สระ เ- และ ร.เรือ" },
      { original: "พฤติกำ", suggested: "พฤติกรรม", reason: "" }
    ])
  }

  return (
    <div className="layout-container w-full h-full flex flex-1">
      {/* Left: Editor */}
      <div className="editor-panel">
        {/* Toolbar */}
        <div className="toolbar">
          <span className="tool-dropdown">Sarabun ▼</span>
          <span className="tool-dropdown">16 px ▼</span>
          <div className="divider"></div>
          <span className="tool-icon bold">B</span>
          <span className="tool-icon italic">I</span>
          <div className="spacer"></div>
          <button className="check-btn" onClick={simulateCheck}>
            ตรวจสอบข้อความ
          </button>
        </div>

        {/* Rich Text Area */}
        <div className="text-area-container">
          <div className="text-area" contentEditable="true" suppressContentEditableWarning>
            <h3 className="doc-title">ระบบโครงสร้างความต้องการเบื้องต้น</h3>
            <div className="doc-content">
              เทคโนโลยีในปัจจุบันมีการเปลี่ยนแปลงอย่าง<span className="highlight-red">รวดเร้ว</span> ซึ่งส่งผลกระทบต่อ<span className="highlight-red">พฤติกำ</span>ของผู้ใช้งานโดยตรง
              ดังนั้นการนำ AI เข้ามาช่วยวิเคราะห์และ<span className="highlight-blue">แก้ไขอัตโนมัติ
              (UC-06)</span> จึงเป็นสิ่งที่จำเป็นอย่างยิ่งเพื่อลดข้อผิดพลาดในเอกสารที่<span className="highlight-red">สำคัน</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="footer">
          <span className="stats">นับคำ: 45 คำ | ตัวอักษร: 342</span>
          <span className="status-badge">SAVED</span>
        </div>
      </div>

      {/* Right: AI Assistant Panel */}
      <div className="assistant-panel">
        <div className="assistant-header">
          <h3>คำแนะนำจาก AI</h3>
          <span className="badge">พบ 3 จุด</span>
        </div>

        <div className="assistant-content">
          {highlights.length > 0 ? (
            <>
              {/* Error 1 */}
              <div className="error-card">
                <div className="error-badge">สะกดผิด</div>
                <div className="error-words">
                  <div className="old-word">รวดเร้ว</div>
                  <div className="new-word">รวดเร็ว</div>
                </div>
                <p className="error-desc">คำที่ถูกต้องใช้สระ เ- และ ร.เรือ</p>
                <div className="card-actions">
                  <button className="btn-skip">ข้าม</button>
                  <button className="btn-apply">นำไปใช้</button>
                </div>
              </div>
              
              {/* Error 2 */}
              <div className="error-card">
                <div className="error-badge">สะกดผิด</div>
                <div className="error-words">
                  <div className="old-word">พฤติกำ</div>
                  <div className="new-word">พฤติกรรม</div>
                </div>
                <div className="card-actions mt-4">
                  <button className="btn-skip">ข้าม</button>
                  <button className="btn-apply">นำไปใช้</button>
                </div>
              </div>
            </>
          ) : (
            <div className="empty-state">
              รอการตรวจสอบข้อความ...
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        .layout-container {
          display: flex;
          width: 100%;
          height: 100%;
          gap: 16px;
        }

        .editor-panel {
          flex: 1;
          display: flex;
          flex-direction: column;
          background: white;
          border-radius: 12px;
          border: 1px solid #e2e8f0;
          box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
          overflow: hidden;
        }

        .toolbar {
          height: 56px;
          border-bottom: 1px solid #e2e8f0;
          display: flex;
          align-items: center;
          padding: 0 16px;
          gap: 8px;
          background: white;
        }

        .tool-dropdown {
          font-size: 12px;
          font-weight: 700;
          padding: 6px 12px;
          background-color: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 6px;
          color: #334155;
        }

        .divider {
          width: 1px;
          height: 24px;
          background-color: #e2e8f0;
          margin: 0 8px;
        }

        .tool-icon {
          font-size: 18px;
          color: #475569;
          padding: 0 8px;
        }
        .tool-icon.bold { font-weight: 700; }
        .tool-icon.italic { font-style: italic; font-family: serif; }

        .spacer {
          flex: 1;
        }

        .check-btn {
          padding: 8px 20px;
          background-color: #4f46e5;
          color: white;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 700;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }

        .text-area-container {
          flex: 1;
          padding: 32px;
          overflow-y: auto;
        }

        .text-area {
          outline: none;
          color: #1e293b;
          font-family: inherit;
          line-height: 2.25rem;
          font-size: 18px;
        }

        .doc-title {
          font-size: 24px;
          font-weight: 700;
          margin-bottom: 16px;
          padding-bottom: 8px;
          border-bottom: 1px solid #f1f5f9;
        }
        
        .doc-content {
          margin-top: 16px;
        }

        .highlight-red {
          display: inline-block;
          padding: 0 4px;
          background-color: #ffe4e6;
          border-bottom: 3px solid #f43f5e;
          color: #9f1239;
          font-weight: 700;
          border-radius: 2px;
        }

        .highlight-blue {
          background-color: #eef2ff;
          color: #4338ca;
          font-weight: 700;
          padding: 0 4px;
          border-radius: 4px;
          border: 1px solid #c7d2fe;
        }

        .footer {
          height: 40px;
          border-top: 1px solid #e2e8f0;
          background-color: #f8fafc;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 16px;
        }

        .stats {
          font-size: 12px;
          font-weight: 700;
          color: #64748b;
        }

        .status-badge {
          font-size: 10px;
          font-weight: 700;
          color: #64748b;
          background-color: white;
          padding: 4px 8px;
          border-radius: 4px;
          border: 1px solid #e2e8f0;
          text-transform: uppercase;
        }

        .assistant-panel {
          width: 320px;
          background: white;
          border-radius: 12px;
          border: 1px solid #e2e8f0;
          display: flex;
          flex-direction: column;
          box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
          overflow: hidden;
        }

        .assistant-header {
          height: 56px;
          border-bottom: 1px solid #e2e8f0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 20px;
          background-color: #f8fafc;
        }

        .assistant-header h3 {
          font-size: 14px;
          font-weight: 900;
          color: #1e293b;
        }

        .badge {
          background-color: #ffe4e6;
          color: #be123c;
          font-size: 12px;
          font-weight: 900;
          padding: 4px 8px;
          border-radius: 9999px;
          border: 1px solid #fecdd3;
        }

        .assistant-content {
          flex: 1;
          overflow-y: auto;
          padding: 16px;
          background-color: rgba(248, 250, 252, 0.5);
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .empty-state {
          text-align: center;
          color: #64748b;
          font-size: 13px;
          margin-top: 40px;
        }

        .error-card {
          background-color: white;
          padding: 16px;
          border-radius: 12px;
          border: 2px solid #fecdd3;
          box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
          position: relative;
        }

        .error-badge {
          font-size: 10px;
          font-weight: 900;
          color: white;
          background-color: #f43f5e;
          padding: 2px 8px;
          border-radius: 4px;
          text-transform: uppercase;
          letter-spacing: 0.025em;
          display: inline-block;
          margin-bottom: 12px;
        }

        .error-words {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }

        .old-word {
          color: #94a3b8;
          text-decoration: line-through;
          text-decoration-color: #f43f5e;
          text-decoration-thickness: 2px;
          font-weight: 700;
          font-size: 18px;
        }

        .new-word {
          color: #059669;
          font-weight: 900;
          font-size: 20px;
        }

        .error-desc {
          font-size: 11px;
          color: #475569;
          font-weight: 500;
          background-color: #f1f5f9;
          padding: 8px;
          border-radius: 4px;
          border: 1px solid #e2e8f0;
          margin-top: 8px;
        }

        .card-actions {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
          margin-top: 16px;
        }

        .btn-skip {
          background-color: white;
          border: 1px solid #cbd5e1;
          color: #475569;
          font-size: 11px;
          font-weight: 700;
          padding: 8px 0;
          border-radius: 8px;
        }

        .btn-apply {
          background-color: #4f46e5;
          color: white;
          font-size: 11px;
          font-weight: 700;
          padding: 8px 0;
          border-radius: 8px;
        }
      `}</style>
    </div>
  )
}

export default MainEditor
