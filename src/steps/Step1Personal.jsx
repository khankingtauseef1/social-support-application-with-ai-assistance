import React from "react";
import InputField from "../components/InputField";
import SelectField from "../components/SelectField";
import { genderOptions } from "../constants/formData";

const Step1Personal = ({ formData, handleChange, errors }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <InputField
        label="Full Name"
        value={formData.name}
        onChange={handleChange("name")}
        error={errors.name}
        required
        placeholder="Enter your full name"
      />

      <InputField
        label="National ID"
        value={formData.nationalId}
        onChange={handleChange("nationalId")}
        error={errors.nationalId}
        maxLength="20"
        required
        placeholder="Enter your national ID"
      />

      <InputField
        label="Email"
        value={formData.email}
        onChange={handleChange("email")}
        error={errors.email}
        type="email"
        required
        placeholder="your.email@example.com"
      />

      <InputField
        label="Phone"
        value={formData.phone}
        onChange={handleChange("phone")}
        error={errors.phone}
        type="tel"
        maxLength="12"
        required
        placeholder="971xxxxxxxxx"
      />

      <InputField
        label="Date of Birth"
        value={formData.dateOfBirth}
        onChange={handleChange("dateOfBirth")}
        error={errors.dateOfBirth}
        type="date"
        required
      />

      <SelectField
        label="Gender"
        value={formData.gender}
        onChange={handleChange("gender")}
        error={errors.gender}
        options={genderOptions}
        required
      />

      <div className="md:col-span-2">
        <InputField
          label="Address"
          value={formData.address}
          onChange={handleChange("address")}
          error={errors.address}
          required
          placeholder="Enter your full address"
        />
      </div>

      <InputField
        label="City"
        value={formData.city}
        onChange={handleChange("city")}
        error={errors.city}
        required
        placeholder="Enter your city"
      />

      <InputField
        label="State"
        value={formData.state}
        onChange={handleChange("state")}
        error={errors.state}
        required
        placeholder="Enter your state"
      />

      <InputField
        label="Country"
        value={formData.country}
        onChange={handleChange("country")}
        error={errors.country}
        required
        placeholder="Enter your country"
      />
    </div>
  );
};

export default Step1Personal;
