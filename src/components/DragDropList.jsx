import React, { useState } from "react";
import { initialList } from "../data/sampleData";
import classes from "../styles/DragDropList.module.css";

function DragDropList() {
  const [items, setItems] = useState(initialList);
  const [draggedItem, setDraggedItem] = useState(null);
  const [dragOverIndex, setDragOverIndex] = useState(null);

  const handleDragStart = (e, item, index) => {
    setDraggedItem({ item, index });
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e, index) => {
    e.preventDefault();
    setDragOverIndex(index);
  };

  const handleDragLeave = () => {
    setDragOverIndex(null);
  };

  const handleDrop = (e, dropIndex) => {
    e.preventDefault();

    if (draggedItem === null) return;

    const newItems = [...items];
    const draggedItemData = newItems.splice(draggedItem.index, 1)[0];

    // Adjust drop index if item was moved from before the drop position
    const adjustedDropIndex =
      draggedItem.index < dropIndex ? dropIndex - 1 : dropIndex;
    newItems.splice(adjustedDropIndex, 0, draggedItemData);

    setItems(newItems);
    setDraggedItem(null);
    setDragOverIndex(null);
  };

  const handleDragEnd = () => {
    setDraggedItem(null);
    setDragOverIndex(null);
  };

  return (
    <div className={classes.container}>
      <h2 className={classes.title}>Drag & Drop Sortable List</h2>
      <p className={classes.instruction}>Drag items to reorder them</p>

      <div className={classes.listContainer}>
        {items.map((item, index) => (
          <div
            key={item.id}
            draggable
            onDragStart={(e) => handleDragStart(e, item, index)}
            onDragOver={(e) => handleDragOver(e, index)}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, index)}
            onDragEnd={handleDragEnd}
            className={`${classes.listItem} ${
              draggedItem?.index === index ? classes.dragging : ""
            } ${dragOverIndex === index ? classes.dragOver : ""}`}
          >
            <span className={classes.dragHandle}>⋮⋮</span>
            <span className={classes.itemText}>{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DragDropList;
