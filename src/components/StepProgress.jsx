import React from "react";

const StepProgress = ({ steps, activeStep }) => {
  return (
    <nav className="mb-8" aria-label="Application progress" role="navigation">
      <ol className="flex items-center justify-between">
        {steps.map((step, index) => {
          const isCompleted = index < activeStep;
          const isCurrent = index === activeStep;

          return (
            <React.Fragment key={step}>
              <li className="flex flex-col items-center flex-1">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                    index <= activeStep
                      ? "bg-blue-600 text-white shadow-lg"
                      : "bg-gray-300 text-gray-600"
                  }`}
                  aria-current={isCurrent ? "step" : undefined}
                  aria-label={`Step ${index + 1}: ${step}${
                    isCompleted
                      ? " (completed)"
                      : isCurrent
                      ? " (current)"
                      : " (upcoming)"
                  }`}
                  role="img"
                >
                  {index + 1}
                </div>
                <p
                  className={`mt-2 text-xs md:text-sm text-center transition-colors ${
                    index <= activeStep
                      ? "text-blue-600 font-medium"
                      : "text-gray-500"
                  }`}
                  aria-hidden="true"
                >
                  {step}
                </p>
              </li>
              {index < steps.length - 1 && (
                <div
                  className={`h-1 flex-1 mx-2 transition-colors ${
                    index < activeStep ? "bg-blue-600" : "bg-gray-300"
                  }`}
                  role="presentation"
                  aria-hidden="true"
                />
              )}
            </React.Fragment>
          );
        })}
      </ol>
    </nav>
  );
};

export default StepProgress;
