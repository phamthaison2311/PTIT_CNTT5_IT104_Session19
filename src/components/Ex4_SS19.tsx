import React, { useState, useEffect } from "react";

export default function Ex4_SS17() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [touched, setTouched] = useState({ name: false, email: false });

  useEffect(() => {
    if (touched.name) {
      if (name.length === 0) {
        setNameError("Trường này bắt buộc");
      } else {
        setNameError("");
      }
    }
    if (touched.email) {
      if (email.length === 0) {
        setEmailError("Trường này bắt buộc");
      } else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email)) {
        setEmailError("Email không hợp lệ");
      } else {
        setEmailError("");
      }
    }
  }, [name, email, touched]);

  const handleChangeName = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
    if (!touched.name) setTouched((prev) => ({ ...prev, name: true }));
  };

  const handleChangeEmail = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    if (!touched.email) setTouched((prev) => ({ ...prev, email: true }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTouched({ name: true, email: true });
    setTimeout(() => {
      if (nameError || emailError || !name || !email) {
        alert("Vui lòng nhập đầy đủ và đúng thông tin!");
        return;
      }
      alert("Đăng ký thành công!");
    }, 0);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Đăng ký thông tin</h3>
      <div>
        <label>Họ tên</label>
        <input
          type="text"
          value={name}
          onChange={handleChangeName}
          onBlur={() => setTouched((prev) => ({ ...prev, name: true }))}
        />
        {touched.name && nameError && (
          <p style={{ color: "red" }}>{nameError}</p>
        )}
      </div>
      <div>
        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={handleChangeEmail}
          onBlur={() => setTouched((prev) => ({ ...prev, email: true }))}
        />
        {touched.email && emailError && (
          <p style={{ color: "red" }}>{emailError}</p>
        )}
      </div>
      <button type="submit">Gửi</button>
    </form>
  );
}
