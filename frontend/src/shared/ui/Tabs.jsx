import React, { useState } from 'react';

const Tabs = ({ tabs = [], defaultTab = 0, onChange }) => {
  const [activeTab, setActiveTab] = useState(defaultTab);

  const handleTabClick = (index) => {
    setActiveTab(index);
    onChange?.(index);
  };

  return (
    <div>
      <div style={{ display: 'flex', gap: '0.5rem', borderBottom: '2px solid rgba(255,255,255,0.05)', marginBottom: '1.5rem' }}>
        {tabs.map((tab, i) => (
          <button key={i} onClick={() => handleTabClick(i)}
            style={{
              padding: '0.8rem 1.5rem', background: 'none', border: 'none',
              color: activeTab === i ? '#667eea' : '#a0aec0', cursor: 'pointer',
              fontWeight: activeTab === i ? 600 : 400,
              borderBottom: activeTab === i ? '2px solid #667eea' : '2px solid transparent',
              marginBottom: '-2px', transition: 'all 0.3s'
            }}>
            {tab.icon && <span style={{ marginRight: '0.5rem' }}>{tab.icon}</span>}
            {tab.label}
          </button>
        ))}
      </div>
      <div>{tabs[activeTab]?.content}</div>
    </div>
  );
};

export default Tabs;