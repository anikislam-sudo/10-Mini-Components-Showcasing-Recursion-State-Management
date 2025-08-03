import React, { useState } from "react";
import { menuData } from "../data/sampleData";
import classes from "../styles/TreeMenu.module.css";

const MenuItem = ({ item, depth = 0 }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className={classes.menuItem}>
      <button
        className={classes.menuButton}
        style={{ paddingLeft: `${depth * 20 + 16}px` }}
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <span className={classes.icon}>{item.icon}</span>
        <span className={classes.title}>{item.title}</span>
        {item.children.length > 0 && (
          <span
            className={`${classes.expandIcon} ${
              isExpanded ? classes.expanded : ""
            }`}
          >
            ▶
          </span>
        )}
      </button>

      {isExpanded && item.children.length > 0 && (
        <div className={classes.children}>
          {item.children.map((child) => (
            <MenuItem key={child.id} item={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
};

function TreeMenu() {
  return (
    <div className={classes.container}>
      <h2 className={classes.title}>Tree Menu Component</h2>
      <div className={classes.menuContainer}>
        <div className={classes.menu}>
          {menuData.map((item) => (
            <MenuItem key={item.id} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default TreeMenu;
