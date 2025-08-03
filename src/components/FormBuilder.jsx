import React, { useState } from "react";
import { initialFormFields } from "../data/sampleData";
import classes from "../styles/FormBuilder.module.css";

const FormField = ({ field, formData, onFieldChange, depth = 0 }) => {
  const shouldShowChildren = field.children.some(
    (child) => !child.condition || formData[field.id] === child.condition
  );

  const renderField = () => {
    switch (field.type) {
      case "text":
      case "email":
      case "number":
        return (
          <input
            type={field.type}
            value={formData[field.id] || ""}
            onChange={(e) => onFieldChange(field.id, e.target.value)}
            className={classes.input}
            placeholder={`Enter ${field.label.toLowerCase()}`}
          />
        );

      case "select":
        return (
          <select
            value={formData[field.id] || ""}
            onChange={(e) => onFieldChange(field.id, e.target.value)}
            className={classes.select}
          >
            <option value="">Select an option</option>
            {field.options?.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        );

      default:
        return null;
    }
  };

  return (
    <div
      className={classes.fieldContainer}
      style={{ marginLeft: `${depth * 20}px` }}
    >
      <div className={classes.fieldGroup}>
        <label className={classes.label}>
          {field.label}
          {field.required && <span className={classes.required}>*</span>}
        </label>
        {renderField()}
      </div>

      {shouldShowChildren && field.children.length > 0 && (
        <div className={classes.conditionalFields}>
          {field.children
            .filter(
              (child) =>
                !child.condition || formData[field.id] === child.condition
            )
            .map((child) => (
              <FormField
                key={child.id}
                field={child}
                formData={formData}
                onFieldChange={onFieldChange}
                depth={depth + 1}
              />
            ))}
        </div>
      )}
    </div>
  );
};

function FormBuilder() {
  const [formData, setFormData] = useState({});
  const [fields, setFields] = useState(initialFormFields);

  const handleFieldChange = (fieldId, value) => {
    setFormData((prev) => ({
      ...prev,
      [fieldId]: value,
    }));
  };

  const addField = () => {
    const newField = {
      id: Date.now(),
      type: "text",
      label: "New Field",
      required: false,
      children: [],
    };
    setFields((prev) => [...prev, newField]);
  };

  return (
    <div className={classes.container}>
      <h2 className={classes.title}>Mini Form Builder</h2>

      <div className={classes.formContainer}>
        <div className={classes.formSection}>
          <h3 className={classes.sectionTitle}>Form Preview</h3>
          <form className={classes.form}>
            {fields.map((field) => (
              <FormField
                key={field.id}
                field={field}
                formData={formData}
                onFieldChange={handleFieldChange}
              />
            ))}

            <button
              type="button"
              onClick={addField}
              className={classes.addButton}
            >
              + Add Field
            </button>
          </form>
        </div>

        <div className={classes.dataSection}>
          <h3 className={classes.sectionTitle}>Form Data</h3>
          <pre className={classes.dataDisplay}>
            {JSON.stringify(formData, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
}

export default FormBuilder;
