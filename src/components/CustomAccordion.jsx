import React, { useState } from "react";
import { accordionData } from "../data/sampleData";
import classes from "../styles/CustomAccordion.module.css";

const AccordionItem = ({ item, depth = 0 }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className={classes.accordionItem}
      style={{ marginLeft: `${depth * 10}px` }}
    >
      <button
        className={classes.accordionHeader}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className={classes.headerText}>{item.title}</span>
        <span className={`${classes.chevron} ${isOpen ? classes.open : ""}`}>
          ▼
        </span>
      </button>

      {isOpen && (
        <div className={classes.accordionContent}>
          <p className={classes.content}>{item.content}</p>

          {item.children.length > 0 && (
            <div className={classes.nestedItems}>
              {item.children.map((child) => (
                <AccordionItem key={child.id} item={child} depth={depth + 1} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

function CustomAccordion() {
  return (
    <div className={classes.container}>
      <h2 className={classes.title}>Custom Accordion with Nested Items</h2>
      <div className={classes.accordion}>
        {accordionData.map((item) => (
          <AccordionItem key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

export default CustomAccordion;
