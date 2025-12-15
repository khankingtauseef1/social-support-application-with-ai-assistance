export const validateEmail = (email) => {
  const re = /\S+@\S+\.\S+/;
  return re.test(email);
};

export const validatePhone = (phone) => {
  const re = /^[\d\s\-\+\(\)]+$/;
  return re.test(phone) && phone.length >= 12;
};

export const validateStep1 = (formData) => {
  const errors = {};

  if (!formData.name?.trim()) errors.name = "Name is required";
  if (!formData.nationalId?.trim())
    errors.nationalId = "National ID is required";
  if (!formData.dateOfBirth) errors.dateOfBirth = "Date of Birth is required";
  if (!formData.gender) errors.gender = "Gender is required";
  if (!formData.address?.trim()) errors.address = "Address is required";
  if (!formData.city?.trim()) errors.city = "City is required";
  if (!formData.state?.trim()) errors.state = "State is required";
  if (!formData.country?.trim()) errors.country = "Country is required";
  if (!formData.phone?.trim()) errors.phone = "Phone is required";
  else if (!validatePhone(formData.phone))
    errors.phone = "Phone number is invalid";
  if (!formData.email?.trim()) errors.email = "Email is required";
  else if (!validateEmail(formData.email)) errors.email = "Email is invalid";

  return errors;
};

export const validateStep2 = (formData) => {
  const errors = {};

  if (!formData.maritalStatus)
    errors.maritalStatus = "Marital Status is required";
  if (!formData.dependents && formData.dependents !== 0) {
    errors.dependents = "Number of Dependents is required";
  } else if (formData.dependents < 0) {
    errors.dependents = "Dependents cannot be negative";
  }
  if (!formData.employmentStatus)
    errors.employmentStatus = "Employment Status is required";
  if (!formData.monthlyIncome && formData.monthlyIncome !== 0) {
    errors.monthlyIncome = "Monthly Income is required";
  } else if (formData.monthlyIncome < 0) {
    errors.monthlyIncome = "Income cannot be negative";
  }
  if (!formData.housingStatus)
    errors.housingStatus = "Housing Status is required";

  return errors;
};

export const validateStep3 = (formData) => {
  const errors = {};

  if (!formData.financialSituation?.trim()) {
    errors.financialSituation = "Financial Situation is required";
  } else if (formData.financialSituation.length < 50) {
    errors.financialSituation =
      "Please provide more details (at least 50 characters)";
  }

  if (!formData.employmentCircumstances?.trim()) {
    errors.employmentCircumstances = "Employment Circumstances is required";
  } else if (formData.employmentCircumstances.length < 50) {
    errors.employmentCircumstances =
      "Please provide more details (at least 50 characters)";
  }

  if (!formData.reasonForApplying?.trim()) {
    errors.reasonForApplying = "Reason for Applying is required";
  } else if (formData.reasonForApplying.length < 50) {
    errors.reasonForApplying =
      "Please provide more details (at least 50 characters)";
  }

  return errors;
};

export const validateStep = (step, formData) => {
  switch (step) {
    case 0:
      return validateStep1(formData);
    case 1:
      return validateStep2(formData);
    case 2:
      return validateStep3(formData);
    default:
      return {};
  }
};
