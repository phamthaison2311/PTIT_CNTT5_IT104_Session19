import React, { useState, useEffect } from "react";

export default function Ex6_SS17() {
  const [key, setKey] = useState("");

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      setKey(e.key);
    };
    window.addEventListener("keydown", handler);
    return () => {
      window.removeEventListener("keydown", handler);
    };
  }, []);

  return (
    <div>
      <h3>Nhấn một phím bất kỳ trên bàn phím</h3>
      {key && (
        <p>
          Bạn vừa nhấn phím: <b>{key}</b>
        </p>
      )}
    </div>
  );
}
