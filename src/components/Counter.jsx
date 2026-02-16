import { useDispatch, useSelector } from "react-redux";
import { decrement, increment } from "../JS/actions";
import { useState } from "react";

const Counter = () => {
  // se servir des state dans le store
  const counter = useSelector((state) => state.counter);
  //appel des actions : dispatch
  const dispatch = useDispatch();
  const [pas, setPas] = useState(1);
  return (
    <div>
      <button onClick={() => dispatch(increment(Number(pas)))}>Increment</button>
      <input
        placeholder="Donne moi le pas"
        style={{ width: "50px", marginLeft: "10px" }}
        value={pas}
        onChange={(e)=> setPas(e.target.value)}
      />
      <p>{counter}</p>
      <button onClick={() => dispatch(decrement())}>Decrement</button>
    </div>
  );
};

export default Counter;
