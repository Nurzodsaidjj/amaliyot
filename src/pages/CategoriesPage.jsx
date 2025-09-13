import { useSelector, useDispatch } from "react-redux";
import { Table, Button, Input, Modal, Form, Space, Popconfirm, message } from "antd";
import { useState } from "react";
import { addCategory, updateCategory, deleteCategory, resetCategories } from "../features/categories/categorySlice";
import { deleteSubCategoriesByCategory, resetSubCategories } from "../features/subcategories/subcategorySlice";
import { Link } from "react-router-dom";
import { EditOutlined, DeleteOutlined, PlusOutlined, ReloadOutlined } from "@ant-design/icons";

export default function CategoriesPage() {
  const categories = useSelector((state) => state.categories);
  const subCategories = useSelector((state) => state.subCategories);
  const dispatch = useDispatch();
  
  const [search, setSearch] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [form] = Form.useForm();

  // Filter categories based on search
  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(search.toLowerCase())
  );

  // Get subcategory count for each category
  const getCategorySubCount = (categoryId) => {
    return subCategories.filter(sub => sub.categoryId === categoryId).length;
  };

  const handleAdd = () => {
    setEditingCategory(null);
    form.resetFields();
    setModalVisible(true);
  };

  const handleEdit = (category) => {
    setEditingCategory(category);
    form.setFieldsValue({
      name: category.name,
      description: category.description
    });
    setModalVisible(true);
  };

  const handleDelete = (categoryId) => {
    // Also delete all subcategories belonging to this category
    dispatch(deleteSubCategoriesByCategory(categoryId));
    dispatch(deleteCategory(categoryId));
    message.success('Category and its subcategories deleted successfully');
  };

  const handleSubmit = (values) => {
    if (editingCategory) {
      dispatch(updateCategory({
        id: editingCategory.id,
        name: values.name,
        description: values.description
      }));
      message.success('Category updated successfully');
    } else {
      dispatch(addCategory({
        name: values.name,
        description: values.description
      }));
      message.success('Category added successfully');
    }
    setModalVisible(false);
    form.resetFields();
  };

  const handleReset = () => {
    dispatch(resetCategories());
    dispatch(resetSubCategories());
    message.success('Demo data reset successfully');
  };

  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      render: (text, record) => (
        <Link to={`/category/${record.id}`} style={{ fontWeight: 'bold' }}>
          {text}
        </Link>
      ),
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
      ellipsis: true,
    },
    {
      title: 'Sub-Categories',
      key: 'subCount',
      render: (_, record) => (
        <span>{getCategorySubCount(record.id)}</span>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Space>
          <Button
            type="primary"
            size="small"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          >
            Edit
          </Button>
          <Popconfirm
            title="Delete Category"
            description="Are you sure you want to delete this category and all its subcategories?"
            onConfirm={() => handleDelete(record.id)}
            okText="Yes"
            cancelText="No"
          >
            <Button
              danger
              size="small"
              icon={<DeleteOutlined />}
            >
              Delete
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Categories Management</h1>
        <Space>
          <Button
            type="default"
            icon={<ReloadOutlined />}
            onClick={handleReset}
          >
            Reset Demo Data
          </Button>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={handleAdd}
          >
            Add Category
          </Button>
        </Space>
      </div>

      <div style={{ marginBottom: 16 }}>
        <Input.Search
          placeholder="Search categories by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ maxWidth: 400 }}
          allowClear
        />
      </div>

      <Table
        dataSource={filteredCategories}
        columns={columns}
        rowKey="id"
        pagination={{
          pageSize: 10,
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} items`,
        }}
      />

      <Modal
        title={editingCategory ? "Edit Category" : "Add New Category"}
        open={modalVisible}
        onCancel={() => {
          setModalVisible(false);
          form.resetFields();
        }}
        footer={null}
        width={500}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
        >
          <Form.Item
            name="name"
            label="Category Name"
            rules={[
              { required: true, message: 'Please enter category name' },
              { min: 2, message: 'Category name must be at least 2 characters' }
            ]}
          >
            <Input placeholder="Enter category name" />
          </Form.Item>

          <Form.Item
            name="description"
            label="Description"
          >
            <Input.TextArea
              placeholder="Enter category description (optional)"
              rows={3}
            />
          </Form.Item>

          <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
            <Space>
              <Button onClick={() => setModalVisible(false)}>
                Cancel
              </Button>
              <Button type="primary" htmlType="submit">
                {editingCategory ? "Update" : "Add"} Category
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
