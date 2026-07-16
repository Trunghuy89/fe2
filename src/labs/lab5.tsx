import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Alert, Button, Checkbox, Form, Input, Space } from "antd";
import axios from "axios";

interface Category {
  id: number;
  title: string;
  description?: string;
  active: boolean;
}

type CategoryForm = Omit<Category, "id">;

const categoriesApi = "http://localhost:3000/categories";

function Lab5() {
  const [form] = Form.useForm<CategoryForm>();
  const [submitError, setSubmitError] = useState(false);
  const queryClient = useQueryClient();

  const createCategory = useMutation({
    mutationFn: async (values: CategoryForm) =>
      (await axios.post<Category>(categoriesApi, values)).data,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["categories"] });
      setSubmitError(false);
      form.resetFields();
    },
    onError: () => setSubmitError(true),
  });

  return (
    <section style={{ maxWidth: 560, margin: "0 auto", textAlign: "left" }}>
      <h2>Them danh muc</h2>
      {submitError && (
        <Alert
          type="error"
          message="Khong the them danh muc. Hay kiem tra json-server."
          showIcon
          style={{ marginBottom: 16 }}
        />
      )}
      <Form<CategoryForm>
        form={form}
        layout="vertical"
        initialValues={{ active: true }}
        onFinish={(values) => createCategory.mutate(values)}
      >
        <Form.Item
          label="Title"
          name="title"
          rules={[{ required: true, message: "Vui long nhap title." }]}
        >
          <Input />
        </Form.Item>
        <Form.Item label="Description" name="description">
          <Input.TextArea rows={4} />
        </Form.Item>
        <Form.Item name="active" valuePropName="checked">
          <Checkbox>Active</Checkbox>
        </Form.Item>
        <Space>
          <Button type="primary" htmlType="submit" loading={createCategory.isPending}>
            {createCategory.isPending ? "Dang them..." : "Submit"}
          </Button>
          {createCategory.isPending && <span>Dang gui du lieu...</span>}
        </Space>
      </Form>
    </section>
  );
}

export default Lab5;
