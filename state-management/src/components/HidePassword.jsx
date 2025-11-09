import React, { useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";

const HidePassword = () => {
  const [hide, setHide] = useState(false);
  const [password, setPassword] = useState();
 
  

  return (
    <div>
      <div className="flex items-center text-white justify-center bg-gray-500 p-2  rounded-2xl gap-2">
        <input onChange={(e)=> setPassword(e.target.value)}
          class="border-2 outline-none rounded-xl p-2"
          type={hide ? "text" : "password"}
          placeholder="Password"
        />

        <button onClick={() => setHide((prev) => !prev)}>
          {hide ? <FaRegEye size={23} /> : <FaRegEyeSlash size={23} />}
        </button>
      </div>

      <p className="text-xl w-fit h-fit bg-amber-300">{password}</p>
    </div>
  );
};
 
export default HidePassword;
