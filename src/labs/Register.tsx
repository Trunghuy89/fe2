import { Button, Form, Input } from "antd";
import { useNavigate } from "react-router-dom";

export type RegisterData = {
  name: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
};

type RegisterProps = {
  onRegister: (data: RegisterData) => void;
};

function Register({ onRegister }: RegisterProps) {
  const navigate = useNavigate();

  const handleRegister = (data: RegisterData) => {
    console.log("Register:", data);
    onRegister(data);
    navigate("/login");
  };

  return (
    <div className="max-w-md mx-auto text-left">
      <h2 className="text-2xl font-bold mb-4 text-center">Dang ky</h2>

      <Form onFinish={handleRegister} layout="vertical">
        <Form.Item
          label="Name"
          name="name"
          rules={[{ required: true, message: "Hay nhap name" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Email"
          name="email"
          rules={[
            { required: true, message: "Hay nhap email" },
            { type: "email", message: "Email khong dung dinh dang" },
          ]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Phone"
          name="phone"
          rules={[{ required: true, message: "Hay nhap phone" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Password"
          name="password"
          rules={[
            { required: true, message: "Hay nhap password" },
            { min: 6, message: "Password toi thieu 6 ky tu" },
          ]}
        >
          <Input.Password />
        </Form.Item>

        <Form.Item
          label="Confirm Password"
          name="confirmPassword"
          dependencies={["password"]}
          rules={[
            { required: true, message: "Hay nhap confirm password" },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue("password") === value) {
                  return Promise.resolve();
                }

                return Promise.reject(
                  new Error("Confirm Password phai trung Password")
                );
              },
            }),
          ]}
        >
          <Input.Password />
        </Form.Item>

        <Button type="primary" htmlType="submit">
          Dang ky
        </Button>
      </Form>
    </div>
  );
}

export default Register;
