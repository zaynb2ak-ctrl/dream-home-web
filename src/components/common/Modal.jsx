const Modal = ({
  isOpen,
  onClose,
  title,
  children,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

      <div className="bg-white w-[90%] max-w-lg rounded-3xl shadow-2xl p-6 relative">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-5 text-2xl text-gray-500 hover:text-black"
        >
          ×
        </button>

        {/* Title */}
        {title && (
          <h2 className="text-2xl font-bold text-[#1F2937] mb-4">
            {title}
          </h2>
        )}

        {/* Content */}
        <div>
          {children}
        </div>

      </div>
    </div>
  );
};

export default Modal;