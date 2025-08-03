import React, { useState } from "react";
import { initialListV2 } from "../data/sampleData";
import classes from "../styles/ToDoList.module.css";

const initialColumns = {
  todo: {
    title: "To Do",
    items: initialListV2.filter((item) => item.status === "todo"),
  },
  inProgress: {
    title: "In Progress",
    items: initialListV2.filter((item) => item.status === "inProgress"),
  },
  done: {
    title: "Done",
    items: initialListV2.filter((item) => item.status === "done"),
  },
};

let taskIdCounter = initialListV2.length + 1;

const ToDoList = () => {
  const [columns, setColumns] = useState(initialColumns);
  const [draggedItem, setDraggedItem] = useState(null);
  const [newTask, setNewTask] = useState("");
  const [taskColumn, setTaskColumn] = useState("todo");

  const handleDragStart = (e, item, sourceColumn) => {
    setDraggedItem({ item, sourceColumn });
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e, targetColumnKey) => {
    e.preventDefault();
    if (!draggedItem) return;

    const { item, sourceColumn } = draggedItem;

    if (sourceColumn === targetColumnKey) return;

    const newColumns = { ...columns };
    newColumns[sourceColumn].items = newColumns[sourceColumn].items.filter(
      (i) => i.id !== item.id
    );
    newColumns[targetColumnKey].items.push(item);

    setColumns(newColumns);
    setDraggedItem(null);
  };

  const handleAddTask = () => {
    if (newTask.trim() === "") return;

    const newItem = {
      id: taskIdCounter++,
      text: newTask.trim(),
      status: taskColumn,
    };

    const newColumns = { ...columns };
    newColumns[taskColumn].items.push(newItem);
    setColumns(newColumns);
    setNewTask("");
  };

  return (
    <div>
      <div className={classes.addTaskWrapper}>
        <div className={classes.addTaskBox}>
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Enter task..."
            className={classes.input}
          />
          <select
            value={taskColumn}
            onChange={(e) => setTaskColumn(e.target.value)}
            className={classes.select}
          >
            <option value="todo">To Do</option>
            <option value="inProgress">In Progress</option>
            <option value="done">Done</option>
          </select>
          <button onClick={handleAddTask} className={classes.addButton}>
            Add Task
          </button>
        </div>
      </div>

      <div className={classes.board}>
        {Object.entries(columns).map(([columnKey, column]) => (
          <div
            key={columnKey}
            className={classes.column}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, columnKey)}
          >
            <h3 className={classes.columnTitle}>{column.title}</h3>
            {column.items.map((item) => (
              <div
                key={item.id}
                draggable
                onDragStart={(e) => handleDragStart(e, item, columnKey)}
                className={classes.card}
              >
                <span className={classes.dragHandle}>⋮⋮</span>
                <span className={classes.itemText}>{item.text}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ToDoList;
