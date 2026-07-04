import { type FormEvent, useState } from "react";

type Page = "register" | "login" | "lab3";

function Lap3() {
  const [page, setPage] = useState<Page>("register");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [error, setError] = useState("");

  const [productName, setProductName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [description, setDescription] = useState("");
  const [productResult, setProductResult] = useState("");

  const handleRegister = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.includes("@")) {
      setError("Email khong dung dinh dang");
      return;
    }

    if (password.length < 6) {
      setError("Password toi thieu 6 ky tu");
      return;
    }

    if (password !== confirmPassword) {
      setError("Confirm Password phai trung Password");
      return;
    }

    setError("");
    setLoginEmail(email);
    setLoginPassword("");
    setPage("login");
  };

  const handleLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!loginEmail || !loginPassword) {
      setError("Vui long nhap Email va Password");
      return;
    }

    if (loginEmail !== email || loginPassword !== password) {
      setError("Email hoac Password khong dung");
      return;
    }

    setError("");
    setPage("lab3");
  };

  const handleProduct = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const data = {
      tenSanPham: productName,
      gia: price,
      soLuong: quantity,
      moTa: description,
    };

    console.log(data);
    setProductResult(
      `Ten san pham: ${productName} - Gia: ${price} - So luong: ${quantity} - Mo ta: ${description}`
    );
  };

  return (
    <div className="max-w-md mx-auto text-left border rounded p-6">
      {page === "register" && (
        <>
          <h2 className="text-2xl font-bold mb-4 text-center">Dang ky</h2>

          <form onSubmit={handleRegister}>
            <div className="mb-3">
              <label>Name</label>
              <input
                className="w-full border rounded px-3 py-2 mt-1"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </div>

            <div className="mb-3">
              <label>Email</label>
              <input
                className="w-full border rounded px-3 py-2 mt-1"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>

            <div className="mb-3">
              <label>Phone</label>
              <input
                className="w-full border rounded px-3 py-2 mt-1"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
              />
            </div>

            <div className="mb-3">
              <label>Password</label>
              <input
                className="w-full border rounded px-3 py-2 mt-1"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>

            <div className="mb-3">
              <label>Confirm Password</label>
              <input
                className="w-full border rounded px-3 py-2 mt-1"
                type="password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
              />
            </div>

            {error && <p className="text-red-600 mb-3">{error}</p>}

            <button className="w-full bg-blue-600 text-white rounded py-2">
              Dang ky
            </button>
          </form>
        </>
      )}

      {page === "login" && (
        <>
          <h2 className="text-2xl font-bold mb-4 text-center">Dang nhap</h2>

          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <label>Email</label>
              <input
                className="w-full border rounded px-3 py-2 mt-1"
                value={loginEmail}
                onChange={(event) => setLoginEmail(event.target.value)}
              />
            </div>

            <div className="mb-3">
              <label>Password</label>
              <input
                className="w-full border rounded px-3 py-2 mt-1"
                type="password"
                value={loginPassword}
                onChange={(event) => setLoginPassword(event.target.value)}
              />
            </div>

            {error && <p className="text-red-600 mb-3">{error}</p>}

            <button className="w-full bg-blue-600 text-white rounded py-2">
              Dang nhap
            </button>
          </form>
        </>
      )}

      {page === "lab3" && (
        <>
          <h2 className="text-2xl font-bold mb-1 text-center">Lab 3</h2>
          <p className="mb-4 text-center">Xin chao, {name}</p>

          <form onSubmit={handleProduct}>
            <div className="mb-3">
              <label>Ten san pham</label>
              <input
                className="w-full border rounded px-3 py-2 mt-1"
                value={productName}
                onChange={(event) => setProductName(event.target.value)}
              />
            </div>

            <div className="mb-3">
              <label>Gia</label>
              <input
                className="w-full border rounded px-3 py-2 mt-1"
                value={price}
                onChange={(event) => setPrice(event.target.value)}
              />
            </div>

            <div className="mb-3">
              <label>So luong</label>
              <input
                className="w-full border rounded px-3 py-2 mt-1"
                value={quantity}
                onChange={(event) => setQuantity(event.target.value)}
              />
            </div>

            <div className="mb-3">
              <label>Mo ta</label>
              <textarea
                className="w-full border rounded px-3 py-2 mt-1"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
              />
            </div>

            <button className="w-full bg-blue-600 text-white rounded py-2">
              Submit
            </button>
          </form>

          {productResult && <p className="mt-4">{productResult}</p>}
        </>
      )}
    </div>
  );
}

export default Lap3;
