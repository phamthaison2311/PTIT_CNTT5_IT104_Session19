import React, { useMemo } from "react";

const cartItems = [
  { id: 1, name: "Sản phẩm A", price: 10000, quantity: 2 },
  { id: 2, name: "Sản phẩm B", price: 20000, quantity: 3 },
];

export default function Ex1_SS19() {
  const sumPrice = useMemo(() => {
    return cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  }, [cartItems]);
  return (
    <>
      <ul>
        {cartItems.map((key, index) => {
          return (
            <ol key={key.id}>
              {index + 1}: Tên sản phâm: {key.name} - Giá tiền: {key.price} - Số
              lượng: {key.quantity}
            </ol>
          );
        })}
      </ul>
      <h3>Tổng tiền: {sumPrice}</h3>
    </>
  );
}
