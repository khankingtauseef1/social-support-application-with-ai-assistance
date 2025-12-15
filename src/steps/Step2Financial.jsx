import React from "react";
import InputField from "../components/InputField";
import SelectField from "../components/SelectField";
import {
  maritalStatusOptions,
  employmentStatusOptions,
  housingStatusOptions,
} from "../constants/formData";

const Step2Financial = ({ formData, handleChange, errors }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <SelectField
        label="Marital Status"
        value={formData.maritalStatus}
        onChange={handleChange("maritalStatus")}
        error={errors.maritalStatus}
        options={maritalStatusOptions}
        required
      />

      <InputField
        label="Number of Dependents"
        value={formData.dependents}
        onChange={handleChange("dependents")}
        error={errors.dependents}
        type="number"
        required
        placeholder="0"
        min="0"
      />

      <SelectField
        label="Employment Status"
        value={formData.employmentStatus}
        onChange={handleChange("employmentStatus")}
        error={errors.employmentStatus}
        options={employmentStatusOptions}
        required
      />

      <InputField
        label="Monthly Income"
        value={formData.monthlyIncome}
        onChange={handleChange("monthlyIncome")}
        error={errors.monthlyIncome}
        type="number"
        required
        placeholder="0"
        min="0"
      />

      <div className="md:col-span-2">
        <SelectField
          label="Housing Status"
          value={formData.housingStatus}
          onChange={handleChange("housingStatus")}
          error={errors.housingStatus}
          options={housingStatusOptions}
          required
        />
      </div>
    </div>
  );
};

export default Step2Financial;
