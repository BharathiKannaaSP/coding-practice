import { memo, useCallback, useMemo, useState } from "react";

const Child = memo(function ({ onClick }) {
  console.log("Child render");
  return <button onClick={onClick}>Child Button</button>;
});

export const MemoAndCallback = () => {
  const [count, setCount] = useState(0);

  const double = useMemo(() => {
    console.log("Calculating");
    return count * 2;
  }, [count]);

  const increment = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  console.log("Parent render");
  return (
    <>
      <button onClick={increment}>Increment</button>
      {double}
      <Child onClick={increment} />
      {count}
    </>
  );
};
