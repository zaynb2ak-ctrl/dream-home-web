const Loader = ({ text = "Loading..." }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      {/* Spinner */}
      <div className="w-14 h-14 border-4 border-[#E5D4C8] border-t-[#C9A84C] rounded-full animate-spin"></div>

      {/* Loading Text */}
      <p className="mt-4 text-[#555] text-lg font-medium">
        {text}
      </p>
    </div>
  );
};

export default Loader;