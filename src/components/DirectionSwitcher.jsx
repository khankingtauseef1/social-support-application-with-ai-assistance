import useDirection from "../hooks/useDirection";

export default function DirectionSwitch() {
  const { direction, toggleDirection } = useDirection();

  return (
    <div className="flex items-center space-x-2">
      <button
        onClick={toggleDirection}
        className="relative w-24 h-12 bg-gray-300 rounded-full transition-colors duration-300 focus:outline-none"
      >
        {/* Background color based on direction */}
        <div
          className={`absolute inset-0 rounded-full transition-colors duration-300 ${
            direction === "rtl" ? "bg-blue-500" : "bg-gray-300"
          }`}
        ></div>

        {/* Sliding circle */}
        <span
          className={`absolute top-1 left-1 w-10 h-10 bg-white rounded-full shadow-md transform transition-transform duration-300 flex items-center justify-center font-bold text-lg ${
            direction === "rtl" ? "translate-x-12" : "translate-x-0"
          }`}
        >
          {direction === "rtl" ? (
            <span className="absolute top-1/2 -translate-y-1/2 text-gray-700 font-semibold">
              ع
            </span>
          ) : (
            <span className="absolute top-1/2 -translate-y-1/2 text-gray-700 font-semibold">
              E
            </span>
          )}
        </span>

        {/* Optional static labels */}
      </button>
    </div>
  );
}
