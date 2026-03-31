import React from 'react'
import { useTranslation } from 'react-i18next'
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer,
  Tooltip
} from 'recharts'
import { Zap, ShieldCheck, Trophy, CreditCard } from 'lucide-react'

const QuotaDashboard = () => {
  const { t } = useTranslation()
  
  const data = [
    { name: t('dashboard.used'), value: 4500, color: '#6366f1' },
    { name: t('dashboard.remaining'), value: 5500, color: '#1e293b' },
  ]

  const stats = [
    { label: t('dashboard.totalQuota'), value: '10,000', icon: CreditCard, color: 'blue' },
    { label: t('dashboard.history'), value: '124', icon: ShieldCheck, color: 'green' },
    { label: t('dashboard.points'), value: '850', icon: Trophy, color: 'yellow' },
    { label: t('dashboard.speed'), value: 'Fast', icon: Zap, color: 'purple' },
  ]

  return (
    <div className="dashboard-view">
      <h1 className="title">{t('dashboard.title')}</h1>

      <div className="dashboard-grid">
        <div className="chart-card glass-morphism">
          <h3>{t('dashboard.quota')}</h3>
          <div className="chart-content">
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="chart-center-text">
              <p className="percent">45%</p>
              <p className="label">{t('dashboard.used')}</p>
            </div>
          </div>
          <div className="quota-legend">
            <p>{t('dashboard.remaining')}: 5,500 / 10,000</p>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: '45%' }}></div>
            </div>
          </div>
        </div>

        <div className="stats-grid">
          {stats.map((s, i) => (
            <div key={i} className="stat-card glass-morphism">
              <div className={`icon-box ${s.color}`}>
                <s.icon size={24} />
              </div>
              <div className="stat-info">
                <p className="stat-label">{s.label}</p>
                <p className="stat-value">{s.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .dashboard-view {
          padding: 40px;
          animation: fadeIn 0.4s ease-out;
        }

        .title {
          font-size: 32px;
          font-weight: 700;
          margin-bottom: 32px;
        }

        .dashboard-grid {
          display: grid;
          grid-template-columns: 400px 1fr;
          gap: 24px;
        }

        .chart-card {
           padding: 32px;
           border-radius: 24px;
        }

        .chart-content {
          position: relative;
          margin: 20px 0;
        }

        .chart-center-text {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          text-align: center;
        }

        .percent { font-size: 24px; font-weight: 700; }
        .label { font-size: 12px; color: var(--text-muted); }

        .quota-legend {
          text-align: center;
          font-size: 14px;
        }

        .progress-bar {
          height: 8px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 4px;
          margin-top: 12px;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          background: var(--primary);
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
        }

        .stat-card {
          padding: 24px;
          border-radius: 24px;
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .icon-box {
          width: 56px;
          height: 56px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .icon-box.blue { background: rgba(99, 102, 241, 0.1); color: var(--primary); }
        .icon-box.green { background: rgba(16, 185, 129, 0.1); color: var(--success); }
        .icon-box.yellow { background: rgba(245, 158, 11, 0.1); color: var(--warning); }
        .icon-box.purple { background: rgba(139, 92, 246, 0.1); color: #8b5cf6; }

        .stat-label { font-size: 14px; color: var(--text-muted); }
        .stat-value { font-size: 24px; font-weight: 700; margin-top: 4px; }
      `}</style>
    </div>
  )
}

export default QuotaDashboard
