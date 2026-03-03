import React, { useState } from "react";
import Child from "./Child";

const ReactMemo = () => {
  const [count, setCount] = useState(0);

  console.log("parent");

  return (
    <div>
      <h1>ReactMemo</h1>

      <p className="text-3xl">{count}</p>

      <button
        className="p-3 border bg-blue-400"
        onClick={() => setCount(count + 1)}
      >
        update
      </button>

      <hr />

      <Child name={count} />
    </div>
  );
};

export default ReactMemo;