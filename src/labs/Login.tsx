import { useState } from "react";
import { Button, Form, Input } from "antd";
import { useNavigate } from "react-router-dom";
import type { RegisterData } from "./Register";

type LoginProps = {
  user: RegisterData | null;
};

function Login({ user }: LoginProps) {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleLogin = (data: { email: string; password: string }) => {
    if (data.email !== user?.email || data.password !== user?.password) {
      setError("Email hoac password khong dung");
      return;
    }

    console.log("Login:", data);
    setError("");
    navigate("/lab3");
  };

  return (
    <div className="max-w-md mx-auto text-left">
      <h2 className="text-2xl font-bold mb-4 text-center">Dang nhap</h2>

      <Form
        onFinish={handleLogin}
        layout="vertical"
        initialValues={{ email: user?.email }}
      >
        <Form.Item
          label="Email"
          name="email"
          rules={[{ required: true, message: "Hay nhap email" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Password"
          name="password"
          rules={[{ required: true, message: "Hay nhap password" }]}
        >
          <Input.Password />
        </Form.Item>

        {error && <p className="text-red-600">{error}</p>}

        <Button type="primary" htmlType="submit">
          Dang nhap
        </Button>
      </Form>
    </div>
  );
}

export default Login;
