import React, { useState, useRef, useEffect } from "react";

export default function Ex3_SS19() {
  const [value, setValue] = useState("");

  const renderCount = useRef(0);

  useEffect(() => {
    renderCount.current += 1;
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };
  return (
    <>
      <input type="text" value={value} onChange={handleChange} />
      <p>Số lần components: {renderCount.current}</p>
    </>
  );
}
