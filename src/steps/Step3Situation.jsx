import React from "react";
import TextAreaField from "../components/TextAreaField";

const Step3Situation = ({ formData, handleChange, errors, onAiHelp }) => {
  return (
    <div>
      <TextAreaField
        label="Current Financial Situation"
        value={formData.financialSituation}
        onChange={handleChange("financialSituation")}
        error={errors.financialSituation}
        onAiHelp={onAiHelp}
        fieldName="financialSituation"
        required
        placeholder="Describe your current financial situation in detail..."
      />

      <TextAreaField
        label="Employment Circumstances"
        value={formData.employmentCircumstances}
        onChange={handleChange("employmentCircumstances")}
        error={errors.employmentCircumstances}
        onAiHelp={onAiHelp}
        fieldName="employmentCircumstances"
        required
        placeholder="Describe your employment circumstances..."
      />

      <TextAreaField
        label="Reason for Applying"
        value={formData.reasonForApplying}
        onChange={handleChange("reasonForApplying")}
        error={errors.reasonForApplying}
        onAiHelp={onAiHelp}
        fieldName="reasonForApplying"
        required
        placeholder="Explain why you are applying for social support..."
      />
    </div>
  );
};

export default Step3Situation;
