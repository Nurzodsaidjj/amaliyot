import { useSelector, useDispatch } from "react-redux";
import { Table, Button, Input, Modal, Form, Space, Popconfirm, message, Select } from "antd";
import { useState } from "react";
import { addSubCategory, updateSubCategory, deleteSubCategory } from "../features/subcategories/subcategorySlice";
import { EditOutlined, DeleteOutlined, PlusOutlined } from "@ant-design/icons";

export default function SubCategoriesPage() {
  const subCategories = useSelector((state) => state.subCategories);
  const categories = useSelector((state) => state.categories);
  const dispatch = useDispatch();
  
  const [search, setSearch] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [editingSubCategory, setEditingSubCategory] = useState(null);
  const [form] = Form.useForm();

  // Filter subcategories based on search
  const filteredSubCategories = subCategories.filter((subCategory) =>
    subCategory.name.toLowerCase().includes(search.toLowerCase())
  );

  // Get category name by ID
  const getCategoryName = (categoryId) => {
    const category = categories.find(cat => cat.id === categoryId);
    return category ? category.name : 'Unknown Category';
  };

  const handleAdd = () => {
    setEditingSubCategory(null);
    form.resetFields();
    setModalVisible(true);
  };

  const handleEdit = (subCategory) => {
    setEditingSubCategory(subCategory);
    form.setFieldsValue({
      name: subCategory.name,
      description: subCategory.description,
      categoryId: subCategory.categoryId
    });
    setModalVisible(true);
  };

  const handleDelete = (subCategoryId) => {
    dispatch(deleteSubCategory(subCategoryId));
    message.success('Sub-category deleted successfully');
  };

  const handleSubmit = (values) => {
    if (editingSubCategory) {
      dispatch(updateSubCategory({
        id: editingSubCategory.id,
        name: values.name,
        description: values.description,
        categoryId: values.categoryId
      }));
      message.success('Sub-category updated successfully');
    } else {
      dispatch(addSubCategory({
        name: values.name,
        description: values.description,
        categoryId: values.categoryId
      }));
      message.success('Sub-category added successfully');
    }
    setModalVisible(false);
    form.resetFields();
  };

  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      render: (text) => <span style={{ fontWeight: 'bold' }}>{text}</span>,
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
      ellipsis: true,
    },
    {
      title: 'Category',
      key: 'category',
      render: (_, record) => (
        <span>{getCategoryName(record.categoryId)}</span>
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
            title="Delete Sub-Category"
            description="Are you sure you want to delete this sub-category?"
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
        <h1>Sub-Categories Management</h1>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={handleAdd}
          disabled={categories.length === 0}
        >
          Add Sub-Category
        </Button>
      </div>

      {categories.length === 0 && (
        <div style={{ 
          marginBottom: 16, 
          padding: 16, 
          background: '#fff2e8', 
          border: '1px solid #ffbb96',
          borderRadius: 6 
        }}>
          <p style={{ margin: 0, color: '#d46b08' }}>
            No categories available. Please create a category first before adding sub-categories.
          </p>
        </div>
      )}

      <div style={{ marginBottom: 16 }}>
        <Input.Search
          placeholder="Search sub-categories by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ maxWidth: 400 }}
          allowClear
        />
      </div>

      <Table
        dataSource={filteredSubCategories}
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
        title={editingSubCategory ? "Edit Sub-Category" : "Add New Sub-Category"}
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
            name="categoryId"
            label="Category"
            rules={[
              { required: true, message: 'Please select a category' }
            ]}
          >
            <Select placeholder="Select a category">
              {categories.map(category => (
                <Select.Option key={category.id} value={category.id}>
                  {category.name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="name"
            label="Sub-Category Name"
            rules={[
              { required: true, message: 'Please enter sub-category name' },
              { min: 2, message: 'Sub-category name must be at least 2 characters' }
            ]}
          >
            <Input placeholder="Enter sub-category name" />
          </Form.Item>

          <Form.Item
            name="description"
            label="Description"
          >
            <Input.TextArea
              placeholder="Enter sub-category description (optional)"
              rows={3}
            />
          </Form.Item>

          <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
            <Space>
              <Button onClick={() => setModalVisible(false)}>
                Cancel
              </Button>
              <Button type="primary" htmlType="submit">
                {editingSubCategory ? "Update" : "Add"} Sub-Category
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
