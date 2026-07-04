import { useState } from "react";
import {
  Image,
  Table,
  Button,
  Tag,
  Modal,
  Form,
  Input,
  InputNumber,
  Select,
  Space,
} from "antd";

type Student = {
  key: number;
  id: number;
  name: string;
  age: number;
  chuyennganh: string;
  gmail: string;
  status: string;
  avatar: string;
};

function Lab2() {
  const [form] = Form.useForm();
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [dataSource, setDataSource] = useState<Student[]>([
    {
      key: 1,
      id: 1,
      name: "Nguyen Van Huy",
      age: 20,
      chuyennganh: "Cong nghe thong tin",
      gmail: "huynt@gmail.com",
      status: "active",
      avatar:
        "https://khoinguonsangtao.vn/wp-content/uploads/2022/12/hinh-anh-cho-nhe-rang.jpg",
    },
    {
      key: 2,
      id: 2,
      name: "Tran Thi Binh",
      age: 19,
      chuyennganh: "Thiet ke do hoa",
      gmail: "huynt@gmail.com",
      status: "inactive",
      avatar:
        "https://pethouse.com.vn/wp-content/uploads/2023/06/english-bulldog.jpg",
    },
    {
      key: 3,
      id: 3,
      name: "Le Minh Cuong",
      age: 21,
      chuyennganh: "Marketing",
      gmail: "huynt@gmail.com",
      status: "active",
      avatar:
        "https://pethouse.com.vn/wp-content/uploads/2023/06/english-bulldog.jpg",
    },
    {
      key: 4,
      id: 4,
      name: "Pham Hai Dang",
      age: 20,
      chuyennganh: "Quan tri kinh doanh",
      gmail: "huynt@gmail.com",
      status: "inactive",
      avatar:
        "https://pethouse.com.vn/wp-content/uploads/2023/06/english-bulldog.jpg",
    },
  ]);

  const handleDelete = (id: number) => {
    setDataSource(dataSource.filter((item) => item.id !== id));
  };

  const handleEdit = (record: Student) => {
    setEditingStudent(record);
    form.setFieldsValue(record);
  };

  const handleUpdate = () => {
    form.validateFields().then((values) => {
      setDataSource(
        dataSource.map((item) =>
          item.id === editingStudent?.id ? { ...item, ...values } : item
        )
      );
      setEditingStudent(null);
      form.resetFields();
    });
  };

  const columns = [
    {
      title: "ID",
      dataIndex: "id",
    },
    {
      title: "Ten sinh vien",
      dataIndex: "name",
    },
    {
      title: "Tuoi",
      dataIndex: "age",
    },
    {
      title: "Chuyen nganh",
      dataIndex: "chuyennganh",
    },
    {
      title: "Gmail",
      dataIndex: "gmail",
    },
    {
      title: "Status",
      dataIndex: "status",
      render: (value: string) => (
        <Tag color={value === "active" ? "green" : "red"}>{value}</Tag>
      ),
    },
    {
      title: "Avatar",
      dataIndex: "avatar",
      render: (value: string) => <Image src={value} width={100} height={100} />,
    },
    {
      title: "Action",
      render: (_: unknown, record: Student) => (
        <Space>
          <Button type="primary" onClick={() => handleEdit(record)}>
            Sua
          </Button>
          <Button danger onClick={() => handleDelete(record.id)}>
            Xoa
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <>
      <Table columns={columns} dataSource={dataSource} />

      <Modal
        title="Sua sinh vien"
        open={!!editingStudent}
        onOk={handleUpdate}
        onCancel={() => setEditingStudent(null)}
        okText="Luu"
        cancelText="Huy"
      >
        <Form form={form} layout="vertical">
          <Form.Item
            label="Ten sinh vien"
            name="name"
            rules={[{ required: true, message: "Vui long nhap ten" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Tuoi"
            name="age"
            rules={[{ required: true, message: "Vui long nhap tuoi" }]}
          >
            <InputNumber min={1} style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item label="Chuyen nganh" name="chuyennganh">
            <Input />
          </Form.Item>

          <Form.Item label="Gmail" name="gmail">
            <Input />
          </Form.Item>

          <Form.Item label="Status" name="status">
            <Select
              options={[
                { value: "active", label: "active" },
                { value: "inactive", label: "inactive" },
              ]}
            />
          </Form.Item>

          <Form.Item label="Avatar" name="avatar">
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}

export default Lab2;
