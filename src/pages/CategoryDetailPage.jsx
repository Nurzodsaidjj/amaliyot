import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useParams, Link } from 'react-router-dom';
import { 
  Typography, 
  Table, 
  Button, 
  Space, 
  Breadcrumb, 
  Input,
  Modal,
  Form,
  Popconfirm,
  message
} from 'antd';
import { 
  HomeOutlined, 
  AppstoreOutlined, 
  PlusOutlined, 
  EditOutlined, 
  DeleteOutlined 
} from '@ant-design/icons';
import { addSubCategory, updateSubCategory, deleteSubCategory } from '../features/subcategories/subcategorySlice';

const { Title, Text } = Typography;

const CategoryDetailPage = () => {
  const { id } = useParams();
  const categories = useSelector((state) => state.categories);
  const subCategories = useSelector((state) => state.subCategories);
  const dispatch = useDispatch();

  const [search, setSearch] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [editingSubCategory, setEditingSubCategory] = useState(null);
  const [form] = Form.useForm();

  const category = categories.find((cat) => cat.id === id);
  const categorySubCategories = subCategories.filter((sub) => sub.categoryId === id);

  // Filter subcategories based on search
  const filteredSubCategories = categorySubCategories.filter((subCategory) =>
    subCategory.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = () => {
    setEditingSubCategory(null);
    form.resetFields();
    setModalVisible(true);
  };

  const handleEdit = (subCategory) => {
    setEditingSubCategory(subCategory);
    form.setFieldsValue({
      name: subCategory.name,
      description: subCategory.description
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
        categoryId: id
      }));
      message.success('Sub-category updated successfully');
    } else {
      dispatch(addSubCategory({
        name: values.name,
        description: values.description,
        categoryId: id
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

  if (!category) {
    return (
      <div>
        <Breadcrumb style={{ marginBottom: 16 }}>
          <Breadcrumb.Item>
            <Link to="/">
              <HomeOutlined /> Categories
            </Link>
          </Breadcrumb.Item>
          <Breadcrumb.Item>Category Not Found</Breadcrumb.Item>
        </Breadcrumb>
        <Text type="danger">Category not found</Text>
      </div>
    );
  }

  return (
    <div>
      <Breadcrumb style={{ marginBottom: 16 }}>
        <Breadcrumb.Item>
          <Link to="/">
            <HomeOutlined /> Categories
          </Link>
        </Breadcrumb.Item>
        <Breadcrumb.Item>
          <AppstoreOutlined /> {category.name}
        </Breadcrumb.Item>
      </Breadcrumb>

      <div style={{ marginBottom: 24 }}>
        <Title level={2}>{category.name}</Title>
        {category.description && (
          <Text type="secondary" style={{ fontSize: 16 }}>
            {category.description}
          </Text>
        )}
      </div>

      <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Title level={4} style={{ margin: 0 }}>
          Sub-Categories ({filteredSubCategories.length})
        </Title>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={handleAdd}
        >
          Add Sub-Category
        </Button>
      </div>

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
        locale={{
          emptyText: 'No sub-categories found for this category'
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
};

export default CategoryDetailPage;
