import React, { useState } from "react";
import { sampleJson } from "../data/sampleData";
import classes from "../styles/JsonViewer.module.css";

const JsonValue = ({ data, keyName = null, depth = 0 }) => {
  const [isCollapsed, setIsCollapsed] = useState(depth > 2);

  const renderValue = (value) => {
    if (value === null) return <span className={classes.null}>null</span>;
    if (typeof value === "boolean")
      return <span className={classes.boolean}>{value.toString()}</span>;
    if (typeof value === "number")
      return <span className={classes.number}>{value}</span>;
    if (typeof value === "string")
      return <span className={classes.string}>"{value}"</span>;

    if (Array.isArray(value)) {
      return (
        <div className={classes.arrayContainer}>
          <button
            className={classes.toggleButton}
            onClick={() => setIsCollapsed(!isCollapsed)}
          >
            {isCollapsed ? "▶" : "▼"} [{value.length}]
          </button>
          {!isCollapsed && (
            <div className={classes.arrayContent}>
              {value.map((item, index) => (
                <div key={index} className={classes.arrayItem}>
                  <span className={classes.arrayIndex}>{index}:</span>
                  <JsonValue data={item} depth={depth + 1} />
                </div>
              ))}
            </div>
          )}
        </div>
      );
    }

    if (typeof value === "object") {
      const keys = Object.keys(value);
      return (
        <div className={classes.objectContainer}>
          <button
            className={classes.toggleButton}
            onClick={() => setIsCollapsed(!isCollapsed)}
          >
            {isCollapsed ? "▶" : "▼"} {`{${keys.length}}`}
          </button>
          {!isCollapsed && (
            <div className={classes.objectContent}>
              {keys.map((key) => (
                <JsonValue
                  key={key}
                  keyName={key}
                  data={value[key]}
                  depth={depth + 1}
                />
              ))}
            </div>
          )}
        </div>
      );
    }

    return <span>{value}</span>;
  };

  return (
    <div
      className={classes.jsonValue}
      style={{ marginLeft: `${depth * 20}px` }}
    >
      {keyName && <span className={classes.key}>"{keyName}": </span>}
      {renderValue(data)}
    </div>
  );
};

function JsonViewer() {
  return (
    <div className={classes.container}>
      <h2 className={classes.title}>JSON Viewer</h2>
      <div className={classes.jsonContainer}>
        <JsonValue data={sampleJson} />
      </div>
    </div>
  );
}

export default JsonViewer;
