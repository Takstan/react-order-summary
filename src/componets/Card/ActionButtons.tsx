function ActionButtons() {
  return (
    <div className="flex flex-col items-center justify-center gap-5">
      <button className="font-bold bg-[#5d3eff] w-full py-3 rounded-xl text-white shadow-2xl cursor-pointer hover:bg-[#6d51ff]">
        Proceed to Payment
      </button>
      <button className="font-semibold cursor-pointer">Cancel Order</button>
    </div>
  );
}

export default ActionButtons;
