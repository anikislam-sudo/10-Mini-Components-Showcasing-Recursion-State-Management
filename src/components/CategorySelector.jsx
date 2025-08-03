import React, { useState } from "react";
import { categoriesData } from "../data/sampleData";
import classes from "../styles/CategorySelector.module.css";

const CategoryCheckbox = ({
  category,
  selectedCategories,
  onToggle,
  depth = 0,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const isChecked = selectedCategories.includes(category.id);

  return (
    <div
      className={classes.categoryItem}
      style={{ marginLeft: `${depth * 20}px` }}
    >
      <div className={classes.categoryRow}>
        <label className={classes.checkboxLabel}>
          <input
            type="checkbox"
            checked={isChecked}
            onChange={() => onToggle(category.id)}
            className={classes.checkbox}
          />
          <span className={classes.categoryName}>{category.name}</span>
        </label>

        {category.children.length > 0 && (
          <button
            className={classes.expandButton}
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? "−" : "+"}
          </button>
        )}
      </div>

      {isExpanded && category.children.length > 0 && (
        <div className={classes.children}>
          {category.children.map((child) => (
            <CategoryCheckbox
              key={child.id}
              category={child}
              selectedCategories={selectedCategories}
              onToggle={onToggle}
              depth={depth + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
};

function CategorySelector() {
  const [selectedCategories, setSelectedCategories] = useState([]);

  const handleToggle = (categoryId) => {
    setSelectedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  return (
    <div className={classes.container}>
      <h2 className={classes.title}>Category Selector with Subcategories</h2>

      <div className={classes.selectorContainer}>
        <div className={classes.categoriesList}>
          {categoriesData.map((category) => (
            <CategoryCheckbox
              key={category.id}
              category={category}
              selectedCategories={selectedCategories}
              onToggle={handleToggle}
            />
          ))}
        </div>

        <div className={classes.selectedSection}>
          <h3 className={classes.selectedTitle}>Selected Categories:</h3>
          <div className={classes.selectedList}>
            {selectedCategories.length > 0 ? (
              selectedCategories.map((id) => (
                <span key={id} className={classes.selectedTag}>
                  Category {id}
                </span>
              ))
            ) : (
              <span className={classes.noSelection}>
                No categories selected
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CategorySelector;
