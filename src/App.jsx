import { useCallback, useEffect, useRef, useState } from "react";

import "./App.css";

function App() {
  const [length, setLength] = useState(8);
  const [number, setNumber] = useState(false);
  const [character, setcharacter] = useState(false);
  const [password, setPassword] = useState("");

  const passwrodGenerator = useCallback(() => {
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (number) {
      str += "0123456789";
    }
    if (character) {
      str += "!@#$%&*^~!`}{[]_-";
    }
    let pass = "";
    for (let i = 0; i < length; i++) {
      let index = Math.floor(Math.random() * str.length + 1);
      pass += str[index];
    }
    return pass;
  }, [number, length, character]);

  const passwordRef = useRef(null);

  const copyToClipBoard = () => {
    passwordRef.current?.select();
    window.navigator.clipboard.writeText(password);
  };

  useEffect(() => {
    setPassword(passwrodGenerator());
    // console.log("password", passwrodGenerator());
  }, [number, length, character]);

  return (
    <>
      <div className="w-full min-h-screen bg-gray-800 flex justify-center items-center  ">
        <div className="flex flex-wrap   justify-center text-blue-500 bg-black mb-40 px-20 py-4 w-170 h-40 rounded-2xl  items-center">
          <div className="font-bold font-sans text-2xl text-orange-500">
            Password Generator
          </div>
          <div className="flex shadow rounded-lg overflow-hidden w-100 mb-4 bg-amber-50 font-bold">
            <input
              type="text"
              value={password}
              className="w-full py-1 px-3 text-black font-medium"
              placeholder="password"
              readOnly
              ref={passwordRef}
            />
            <button
              onClick={copyToClipBoard}
              className=" bg-blue-500 text-white px-3 py-0.5 hover:bg-blue-400 hover:text-gray-500 hover:shadow-2xl"
            >
              copy
            </button>
          </div>
          <div className="flex text-sm gap-x-2">
            <div className="flex items-center gap-x-1">
              <input
                type="range"
                min={5}
                max={100}
                value={length}
                className="cursor-pointer"
                onChange={(e) => {
                  setLength(e.target.value);
                }}
              />
              <label>Length : {length}</label>
            </div>
            <div className="flex items-center gap-x-1">
              <input
                type="checkbox"
                defaultChecked={number}
                onChange={(e) => {
                  setNumber((prev) => !prev);
                }}
              />{" "}
              <label>NumberAllowed</label>
            </div>
            <div className="flex items-center gap-x-1">
              <input
                type="checkbox"
                defaultChecked={character}
                onChange={(e) => {
                  setcharacter((prev) => !prev);
                }}
              />
              <label>CharacterAllowed</label>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
