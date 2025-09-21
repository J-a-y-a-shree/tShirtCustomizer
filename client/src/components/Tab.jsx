// Tab.jsx
import React from 'react';
import { useSnapshot } from 'valtio';

import state from '../store';
import './Tab.css';

const Tab = ({ tab, isFilterTab, isActiveTab, handleClick }) => {
  const snap = useSnapshot(state);

  const activeStyles = isFilterTab && isActiveTab
    ? { backgroundColor: snap.color, opacity: 0.5 }
    : { backgroundColor: 'transparent', opacity: 1 };

  return (
    <div
      key={tab.name}
      onClick={handleClick}
      className={`tab-btn ${
        isFilterTab ? 'tab-btn--filter glassmorphism' : 'tab-btn--default'
      }`}
      style={activeStyles}
    >
      <img
        src={tab.icon}
        alt={tab.name}
        className={
          isFilterTab ? 'tab-icon--filter' : 'tab-icon--default'
        }
      />
    </div>
  );
};

export default Tab;
