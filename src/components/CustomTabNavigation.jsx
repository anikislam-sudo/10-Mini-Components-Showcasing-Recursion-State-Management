import React, { useState } from "react";
import { tabsData } from "../data/sampleData";
import classes from "../styles/CustomTabNavigation.module.css";

const TabGroup = ({ tabs, activeTab, onTabChange, depth = 0 }) => {
  return (
    <div className={classes.tabGroup} style={{ marginLeft: `${depth * 20}px` }}>
      <div className={classes.tabHeaders}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`${classes.tabHeader} ${
              activeTab === tab.id ? classes.active : ""
            }`}
            onClick={() => onTabChange(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className={classes.tabContent}>
        {tabs.map(
          (tab) =>
            activeTab === tab.id && (
              <div key={tab.id} className={classes.tabPane}>
                <p className={classes.content}>{tab.content}</p>

                {tab.children.length > 0 && (
                  <div className={classes.nestedTabs}>
                    <NestedTabNavigation
                      tabs={tab.children}
                      depth={depth + 1}
                    />
                  </div>
                )}
              </div>
            )
        )}
      </div>
    </div>
  );
};

const NestedTabNavigation = ({ tabs, depth = 0 }) => {
  const [activeTab, setActiveTab] = useState(tabs[0]?.id);

  return (
    <TabGroup
      tabs={tabs}
      activeTab={activeTab}
      onTabChange={setActiveTab}
      depth={depth}
    />
  );
};

function CustomTabNavigation() {
  return (
    <div className={classes.container}>
      <h2 className={classes.title}>Custom Tab Navigation</h2>
      <div className={classes.tabContainer}>
        <NestedTabNavigation tabs={tabsData} />
      </div>
    </div>
  );
}

export default CustomTabNavigation;
