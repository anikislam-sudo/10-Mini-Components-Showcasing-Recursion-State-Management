import React from "react";
import { binaryTreeData } from "../data/sampleData";
import classes from "../styles/BinaryTreeVisualizer.module.css";

const TreeNode = ({ node, position = "root" }) => {
  if (!node) return null;

  return (
    <div className={classes.nodeContainer}>
      <div className={`${classes.node} ${classes[position]}`}>{node.value}</div>

      {(node.left || node.right) && (
        <div className={classes.children}>
          <div className={classes.childContainer}>
            {node.left ? (
              <TreeNode node={node.left} position="left" />
            ) : (
              <div className={classes.emptyNode}>∅</div>
            )}
          </div>

          <div className={classes.childContainer}>
            {node.right ? (
              <TreeNode node={node.right} position="right" />
            ) : (
              <div className={classes.emptyNode}>∅</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

function BinaryTreeVisualizer() {
  return (
    <div className={classes.container}>
      <h2 className={classes.title}>Binary Tree Visualizer</h2>
      <div className={classes.treeContainer}>
        <TreeNode node={binaryTreeData} />
      </div>
    </div>
  );
}

export default BinaryTreeVisualizer;
