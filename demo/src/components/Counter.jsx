import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, withpayload } from "../redux/reducer";

const Counter = () => {
  const count = useSelector((state) => state.counter.count);
  const dispatch = useDispatch();
  return (
    <div>
      <button onClick={() => dispatch(increment())}>+</button>
      {count}
      <button onClick={() => dispatch(decrement())}>-</button>
      <button onClick={() => dispatch(withpayload(8))}>Payload</button>
    </div>
  );
};

export default Counter;
