import heroImg from "../../assets/images/illustration-hero.svg";
import ActionButtons from "./ActionButtons";
import PlanInfo from "./PlanInfo";

function Card() {
  return (
    <div className="bg-white rounded-xl shadow-xl overflow-hidden max-w-[20.5rem] w-full z-10">
      <img
        src={heroImg}
        alt="Person listening to music"
        className="w-full h-auto "
      />
      <div className="p-6 text-center">
        <h1 className="text-blue-950 font-extrabold text-[1.4rem] mb-4">
          Order Summary
        </h1>
        <p className="text-gray-600 text-center  text-[17px] mb-6 ">
          You can now listen to millions of songs, audiobooks, and podcasts on
          any device anywhere you like!
        </p>

        <PlanInfo />
        <ActionButtons />
      </div>
    </div>
  );
}

export default Card;
