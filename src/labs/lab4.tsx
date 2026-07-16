import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Alert,
  Button,
  Form,
  Image,
  Input,
  Modal,
  Popconfirm,
  Space,
  Table,
  message,
  type TableColumnsType,
} from "antd";
import axios from "axios";

type Story = {
  id: number;
  title: string;
  author: string;
  cover: string;
};

type StoryForm = Omit<Story, "id">;

const apiUrl = "http://localhost:3000/stories";

function Lab4() {
  const [form] = Form.useForm<StoryForm>();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStory, setEditingStory] = useState<Story | null>(null);
  const queryClient = useQueryClient();

  const { data = [], isPending, isError } = useQuery({
    queryKey: ["stories"],
    queryFn: async () => (await axios.get<Story[]>(apiUrl)).data,
  });

  const refreshStories = () => queryClient.invalidateQueries({ queryKey: ["stories"] });

  const saveStory = useMutation({
    mutationFn: async (values: StoryForm) => {
      if (editingStory) {
        return axios.put<Story>(`${apiUrl}/${editingStory.id}`, {
          ...values,
          id: editingStory.id,
        });
      }
      return axios.post<Story>(apiUrl, values);
    },
    onSuccess: () => {
      void refreshStories();
      message.success(editingStory ? "Da cap nhat truyen." : "Da them truyen moi.");
      closeModal();
    },
    onError: () => message.error("Thao tac that bai. Hay kiem tra json-server."),
  });

  const deleteStory = useMutation({
    mutationFn: (id: number) => axios.delete(`${apiUrl}/${id}`),
    onSuccess: () => {
      void refreshStories();
      message.success("Da xoa truyen.");
    },
    onError: () => message.error("Khong the xoa truyen."),
  });

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingStory(null);
    form.resetFields();
  };

  const openAddModal = () => {
    setEditingStory(null);
    form.resetFields();
    setIsModalOpen(true);
  };

  const openEditModal = (story: Story) => {
    setEditingStory(story);
    form.setFieldsValue(story);
    setIsModalOpen(true);
  };

  const columns: TableColumnsType<Story> = [
    { title: "Ten truyen", dataIndex: "title", key: "title" },
    { title: "Tac gia", dataIndex: "author", key: "author" },
    {
      title: "Hinh anh",
      dataIndex: "cover",
      key: "cover",
      render: (cover: string, story) =>
        cover ? <Image src={cover} alt={story.title} width={72} /> : "Chua co anh",
    },
    {
      title: "Thao tac",
      key: "actions",
      render: (_, story) => (
        <Space>
          <Button type="primary" onClick={() => openEditModal(story)}>
            Sua
          </Button>
          <Popconfirm
            title="Xoa truyen nay?"
            description="Thao tac nay khong the hoan tac."
            okText="Xoa"
            cancelText="Huy"
            onConfirm={() => deleteStory.mutate(story.id)}
          >
            <Button danger loading={deleteStory.isPending}>Xoa</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  if (isError) {
    return <Alert type="error" message="Khong the tai danh sach truyen." />;
  }

  return (
    <section>
      <Space direction="vertical" size="middle" style={{ width: "100%" }}>
        <Space style={{ justifyContent: "space-between", width: "100%" }}>
          <h2>Danh sach truyen</h2>
          <Button type="primary" onClick={openAddModal}>
            Them truyen
          </Button>
        </Space>

        <Table<Story>
          columns={columns}
          dataSource={data}
          rowKey="id"
          loading={isPending}
          pagination={false}
        />
      </Space>

      <Modal
        title={editingStory ? "Sua truyen" : "Them truyen moi"}
        open={isModalOpen}
        okText={editingStory ? "Luu thay doi" : "Them"}
        cancelText="Huy"
        confirmLoading={saveStory.isPending}
        onCancel={closeModal}
        onOk={() => form.submit()}
      >
        <Form<StoryForm> form={form} layout="vertical" onFinish={(values) => saveStory.mutate(values)}>
          <Form.Item
            label="Ten truyen"
            name="title"
            rules={[{ required: true, message: "Vui long nhap ten truyen." }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Tac gia"
            name="author"
            rules={[{ required: true, message: "Vui long nhap tac gia." }]}
          >
            <Input />
          </Form.Item>
          <Form.Item label="Link hinh anh" name="cover">
            <Input placeholder="https://example.com/cover.jpg" />
          </Form.Item>
        </Form>
      </Modal>
    </section>
  );
}

export default Lab4;
