import React from "react";
import { useNavigate } from "react-router-dom";
import appNotFoundImg from "../../assets/App-Error.png";

const AppNotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col justify-center items-center gap-6 mt-20 px-4">
      <img
        src={appNotFoundImg}
        alt="App Not Found"
        className="w-64 h-64 object-contain"
      />
      <h2 className="text-3xl font-bold text-center ">
        OPPS!! APP NOT FOUND
      </h2>
      <p className="text-center text-gray-600 max-w-md">
        The App you are requesting is not found on our system.  Please try another apps.
      </p>
      <button
        onClick={() => navigate("/apps")}
        className="mt-6 btn btn-xs sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl bg-gradient-to-tl from-[#632EE3] to-[#9F62F2] text-white rounded-2xl hover:bg-gradient-to-br"
      >
        Go Back!
      </button>
    </div>
  );
};

export default AppNotFound;
