import React, { useState } from "react";
import { initialMindMap } from "../data/sampleData";
import classes from "../styles/MindMapBuilder.module.css";

const MindMapNode = ({ node, onAddChild, onUpdateText, depth = 0 }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(node.text);
  const [isExpanded, setIsExpanded] = useState(true);

  const handleSave = () => {
    onUpdateText(node.id, editText);
    setIsEditing(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSave();
    }
    if (e.key === "Escape") {
      setEditText(node.text);
      setIsEditing(false);
    }
  };

  return (
    <div
      className={classes.nodeContainer}
      style={{ marginLeft: `${depth * 40}px` }}
    >
      <div className={classes.nodeCard}>
        {isEditing ? (
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyPress}
            className={classes.editInput}
            autoFocus
          />
        ) : (
          <span
            className={classes.nodeText}
            onDoubleClick={() => setIsEditing(true)}
          >
            {node.text}
          </span>
        )}

        <div className={classes.nodeActions}>
          <button
            className={classes.actionButton}
            onClick={() => onAddChild(node.id)}
            title="Add child node"
          >
            +
          </button>

          {node.children.length > 0 && (
            <button
              className={classes.actionButton}
              onClick={() => setIsExpanded(!isExpanded)}
              title={isExpanded ? "Collapse" : "Expand"}
            >
              {isExpanded ? "−" : "+"}
            </button>
          )}
        </div>
      </div>

      {isExpanded && node.children.length > 0 && (
        <div className={classes.children}>
          {node.children.map((child) => (
            <MindMapNode
              key={child.id}
              node={child}
              onAddChild={onAddChild}
              onUpdateText={onUpdateText}
              depth={depth + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
};

function MindMapBuilder() {
  const [mindMap, setMindMap] = useState(initialMindMap);
  const [nextId, setNextId] = useState(6);

  const addChild = (parentId) => {
    const newNode = {
      id: nextId,
      text: "New Node",
      children: [],
    };

    setNextId((prev) => prev + 1);

    const updateNode = (node) => {
      if (node.id === parentId) {
        return { ...node, children: [...node.children, newNode] };
      }
      return {
        ...node,
        children: node.children.map(updateNode),
      };
    };

    setMindMap(updateNode(mindMap));
  };

  const updateText = (nodeId, newText) => {
    const updateNode = (node) => {
      if (node.id === nodeId) {
        return { ...node, text: newText };
      }
      return {
        ...node,
        children: node.children.map(updateNode),
      };
    };

    setMindMap(updateNode(mindMap));
  };

  return (
    <div className={classes.container}>
      <h2 className={classes.title}>Simple Mind Map Builder</h2>
      <p className={classes.instruction}>
        Double-click to edit nodes, use + to add children
      </p>

      <div className={classes.mindMapContainer}>
        <MindMapNode
          node={mindMap}
          onAddChild={addChild}
          onUpdateText={updateText}
        />
      </div>
    </div>
  );
}

export default MindMapBuilder;
