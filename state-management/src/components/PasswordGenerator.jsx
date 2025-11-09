import React from "react";
import { useState } from "react";

const PasswordGenerator = () => {
  function randomOtp(params) {
    return params[Math.floor(Math.random() * params.length)];
  }
  const [password, setPassword] = useState("")

  function generate() {
    let lower = "abcdefghijklmnopqrstuvwxyz";
    let num = '1234567890';
    let allChar = lower + num
    let length = 6;
    let res = ''


    for (let i = 0; i < length; i++) {
      res += randomOtp(allChar)
    }
    setPassword(res)
  }


  return (
    <div>
      <div className="bg-white shadow-md rounded-2xl p-6 w-80 text-center">
        <h2 className="text-lg font-semibold mb-4 text-gray-700">
         {password}
        </h2>
      
        <button onClick={generate} className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 rounded-md transition-all">
          Generate Password
        </button>
      </div>
    </div>
  );
};

export default PasswordGenerator;
