import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import DirectionSwitcher from "./components/DirectionSwitcher";
import StepProgress from "./components/StepProgress";
import AIDialog from "./components/AIDialog";
import Snackbar from "./components/Snackbar";
import Step1Personal from "./steps/Step1Personal";
import Step2Financial from "./steps/Step2Financial";
import Step3Situation from "./steps/Step3Situation";
import { validateStep } from "./utils/validation";
import { generateAISuggestion } from "./services/openai";
import { steps } from "./constants/formData";
import {
  setPersonalInfo,
  resetPersonalInfo,
} from "./store/slices/personalInfoSlice";
import { resetFamilyInfo, setFamilyInfo } from "./store/slices/familyInfoSlice";
import { resetSituation, setSituation } from "./store/slices/situationSlice";

function App() {
  const dispatch = useDispatch();
  const personalInfo = useSelector((state) => state.personalInfo);
  const familyInfo = useSelector((state) => state.familyInfo);
  const situations = useSelector((state) => state.situations);
  const [activeStep, setActiveStep] = useState(0);
  const formData = { ...personalInfo, ...familyInfo, ...situations };
  const [errors, setErrors] = useState({});
  const [aiDialogOpen, setAiDialogOpen] = useState(false);
  const [currentField, setCurrentField] = useState("");
  const [aiSuggestion, setAiSuggestion] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState("");
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    type: "success",
  });

  const handlePersonalInfoChange = (field) => (e) => {
    if (field === "nationalId" || field === "phone") {
      // Allow only digits for national id and phone
      const cleanedValue = e.target.value.replace(/\D/g, "");
      dispatch(setPersonalInfo({ [field]: cleanedValue }));
    } else {
      dispatch(setPersonalInfo({ [field]: e.target.value }));
    }
    if (errors[field]) {
      setErrors({ ...errors, [field]: "" });
    }
  };

  const handleFamilyInfoChange = (field) => (e) => {
    dispatch(setFamilyInfo({ [field]: e.target.value }));
    if (errors[field]) {
      setErrors({ ...errors, [field]: "" });
    }
  };

  const handleSituationChange = (field) => (e) => {
    dispatch(setSituation({ [field]: e.target.value }));
    if (errors[field]) {
      setErrors({ ...errors, [field]: "" });
    }
  };

  const handleNext = () => {
    const stepErrors = validateStep(activeStep, formData);
    if (Object.keys(stepErrors).length === 0) {
      setActiveStep((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setErrors(stepErrors);
    }
  };

  // Announce step changes to screen readers
  useEffect(() => {
    const announcement = `Step ${activeStep + 1} of ${steps.length}: ${
      steps[activeStep]
    }`;
    const ariaLive = document.getElementById("step-announcement");
    if (ariaLive) {
      ariaLive.textContent = announcement;
    }
  }, [activeStep]);

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async () => {
    const stepErrors = validateStep(activeStep, formData);
    if (Object.keys(stepErrors).length === 0) {
      try {
        // Mock API call
        await fetch("https://jsonplaceholder.typicode.com", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        });

        setSnackbar({
          open: true,
          message: "Application submitted successfully!",
          type: "success",
        });
        dispatch(resetPersonalInfo());
        dispatch(resetFamilyInfo());
        dispatch(resetSituation());
        setActiveStep(0);
      } catch (error) {
        setSnackbar({
          open: true,
          message: "Failed to submit application. Please try again.",
          type: "error",
        });
      }
    } else {
      setErrors(stepErrors);
    }
  };

  const handleAiHelp = (field) => {
    setCurrentField(field);
    setAiDialogOpen(true);
    setAiSuggestion("");
    setAiError("");
  };

  const handleGenerateAiSuggestion = async () => {
    setAiLoading(true);
    setAiError("");

    try {
      const apiKey = process.env.REACT_APP_OPENAI_API_KEY;
      const suggestion = await generateAISuggestion(currentField, apiKey);
      setAiSuggestion(suggestion);
    } catch (error) {
      setAiError(
        error.message || "Failed to generate suggestion. Please try again."
      );
    } finally {
      setAiLoading(false);
    }
  };

  const handleAcceptSuggestion = () => {
    dispatch(setSituation({ [currentField]: aiSuggestion }));
    setAiDialogOpen(false);
    setSnackbar({
      open: true,
      message: "AI suggestion applied!",
      type: "success",
    });
  };

  const renderStep = () => {
    switch (activeStep) {
      case 0:
        return (
          <Step1Personal
            formData={personalInfo}
            handleChange={handlePersonalInfoChange}
            errors={errors}
          />
        );
      case 1:
        return (
          <Step2Financial
            formData={familyInfo}
            handleChange={handleFamilyInfoChange}
            errors={errors}
          />
        );
      case 2:
        return (
          <Step3Situation
            formData={formData}
            handleChange={handleSituationChange}
            errors={errors}
            onAiHelp={handleAiHelp}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div
        id="step-announcement"
        className="sr-only"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      />
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
          <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
            Social Support Application <DirectionSwitcher />
          </h1>
          <p className="text-center text-gray-600 mb-8">
            Complete all steps to submit your application
          </p>

          <StepProgress steps={steps} activeStep={activeStep} />

          <div
            className="min-h-[400px]"
            role="main"
            aria-label={`Step ${activeStep + 1}: ${steps[activeStep]}`}
          >
            {renderStep()}
          </div>

          <div
            className="flex justify-between mt-8"
            aria-label="Form navigation"
            role="navigation"
          >
            <button
              onClick={handleBack}
              disabled={activeStep === 0}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                activeStep === 0
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
              aria-label="Go to previous step"
            >
              Back
            </button>

            {activeStep === steps.length - 1 ? (
              <button
                onClick={handleSubmit}
                className="px-6 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors"
                aria-label="Submit application"
              >
                Submit Application
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
                aria-label="Go to next step"
              >
                Next
              </button>
            )}
          </div>
        </div>
      </div>

      <AIDialog
        isOpen={aiDialogOpen}
        onClose={() => setAiDialogOpen(false)}
        suggestion={aiSuggestion}
        setSuggestion={setAiSuggestion}
        loading={aiLoading}
        error={aiError}
        onGenerate={handleGenerateAiSuggestion}
        onAccept={handleAcceptSuggestion}
      />

      <Snackbar
        open={snackbar.open}
        message={snackbar.message}
        type={snackbar.type}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      />
    </div>
  );
}

export default App;
