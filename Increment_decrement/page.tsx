"use client";

import { useState } from "react";
import Navbar from "../Component/navbar";

export default function InteractivePage() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Navbar />
      <div className="counter_header text-center m-5">
        <h1 className="text-5xl">This is Counter </h1>
        <p className="text-xl"> Count : {count}</p>
      </div>
      <div className="flex flex-wrap gap-2 justify-center ">
        <button className='border-2 p-2 rounded-2xl bg-blue-950' onClick={()=>{setCount(count + 1);}}> Increment </button>

        <button className='border-2 p-2 rounded-2xl bg-blue-950' onClick={()=>{setCount(count - 1);}}> Decrement </button>

      </div>
    </>
  );
}