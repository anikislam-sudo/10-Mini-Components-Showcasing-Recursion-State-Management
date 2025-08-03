import React, { useState } from "react";
import NestedCommentViewer from "./components/NestedCommentViewer";
import CustomAccordion from "./components/CustomAccordion";
import TreeMenu from "./components/TreeMenu";
import JsonViewer from "./components/JsonViewer";
import DragDropList from "./components/DragDropList";
import BinaryTreeVisualizer from "./components/BinaryTreeVisualizer";
import CategorySelector from "./components/CategorySelector";
import MindMapBuilder from "./components/MindMapBuilder";
import CustomTabNavigation from "./components/CustomTabNavigation";
import FormBuilder from "./components/FormBuilder";
import ToDoList from "./components/ToDoList";
import classes from "./styles/App.module.css";

const components = [
  { id: "comments", name: "Nested Comments", component: NestedCommentViewer },
  { id: "accordion", name: "Custom Accordion", component: CustomAccordion },
  { id: "tree-menu", name: "Tree Menu", component: TreeMenu },
  { id: "json-viewer", name: "JSON Viewer", component: JsonViewer },
  { id: "drag-drop", name: "Drag & Drop List", component: DragDropList },
  { id: "binary-tree", name: "Binary Tree", component: BinaryTreeVisualizer },
  { id: "categories", name: "Category Selector", component: CategorySelector },
  { id: "mind-map", name: "Mind Map Builder", component: MindMapBuilder },
  { id: "tabs", name: "Custom Tabs", component: CustomTabNavigation },
  { id: "form-builder", name: "Form Builder", component: FormBuilder },
  { id: "to-do", name: "To Do List", component: ToDoList },
];

function App() {
  const [activeComponent, setActiveComponent] = useState("comments");

  const ActiveComponentRender = components.find(
    (comp) => comp.id === activeComponent
  )?.component;

  return (
    <div className={classes.app}>
      <header className={classes.header}>
        <h1 className={classes.title}>React Practice Projects</h1>
        <p className={classes.subtitle}>
          10 Mini Components Showcasing Recursion & State Management
        </p>
      </header>

      <nav className={classes.navigation}>
        <div className={classes.navGrid}>
          {components.map((comp) => (
            <button
              key={comp.id}
              onClick={() => setActiveComponent(comp.id)}
              className={`${classes.navButton} ${
                activeComponent === comp.id ? classes.active : ""
              }`}
            >
              {comp.name}
            </button>
          ))}
        </div>
      </nav>

      <main className={classes.main}>
        <div className={classes.componentContainer}>
          {ActiveComponentRender && <ActiveComponentRender />}
        </div>
      </main>
    </div>
  );
}

export default App;
