import iconMusic from "../../assets/images/icon-music.svg";

function PlanInfo() {
  return (
    <div className="flex items-center gap-5 bg-[#f8faff] p-4 rounded-lg mb-6">
      <img src={iconMusic} alt="icon-music" />

      <div className="flex flex-col items-start">
        <p className="font-extrabold text-sm">Annual Plan</p>
        <span className="font-bold text-sm text-[#8a91a3]">$59.99/year</span>
      </div>

      <a
        href="#"
        className="ml-auto text-[13.5px] underline font-extrabold text-[#5d3eff] hover:no-underline hover:text-[#6d51ff] cursor-pointer"
      >
        Change
      </a>
    </div>
  );
}

export default PlanInfo;
