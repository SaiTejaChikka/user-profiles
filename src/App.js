// src/App.js
import React, { useState, useEffect } from "react";
import {
  Card,
  Modal,
  Button,
  Form,
  Input,
  Row,
  Col,
  Typography,
  Avatar,
  Space,
} from "antd";
import {
  UserOutlined,
  MailOutlined,
  PhoneOutlined,
  GlobalOutlined,
  EditOutlined,
  DeleteOutlined,
  HeartOutlined,
  HeartFilled,
} from "@ant-design/icons";

const { Meta } = Card;
const { Title, Text } = Typography;

const App = () => {
  // main list of users
  const [users, setUsers] = useState([]);
  // modal state for editing
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [form] = Form.useForm();

  // fetch users once when the component mounts
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((r) => r.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  // open modal and fill the form for editing
  const handleEditClick = (user) => {
    setEditingUser(user);
    form.setFieldsValue(user);
    setIsModalVisible(true);
  };

  // delete a user from state
  const handleDeleteClick = (userId) => {
    setUsers((prev) => prev.filter((u) => u.id !== userId));
  };

  // save edits
  const onFinish = (values) => {
    setUsers((prev) => prev.map((u) => (u.id === editingUser.id ? { ...u, ...values } : u)));
    setIsModalVisible(false);
  };

  const handleModalCancel = () => {
    setIsModalVisible(false);
    form.resetFields();
  };

  // Single card component
  // It contains its own `liked` state so clicking heart only affects that card
  const UserProfileCard = ({ user }) => {
    // whether this card is liked
    const [liked, setLiked] = useState(false);

    // Use i.pravatar.cc to generate a portrait image based on an identifier (email keeps it stable)
    const largeImageUrl = `https://i.pravatar.cc/400?u=${encodeURIComponent(user.email)}`;
    const smallAvatarUrl = `https://i.pravatar.cc/100?u=${encodeURIComponent(user.email)}`;

    return (
      <Card
        hoverable
        style={{ borderRadius: 10 }}
        // custom cover area using fetched image (centered circular crop)
        cover={
          <div
            style={{
              height: 160,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              background: "#f5f5f5",
              borderTopLeftRadius: 10,
              borderTopRightRadius: 10,
            }}
          >
            <img
              src={largeImageUrl}
              alt={`${user.name} avatar`}
              style={{
                width: 120,
                height: 120,
                borderRadius: "50%",
                objectFit: "cover",
                boxShadow: "0 2px 10px rgba(0,0,0,0.12)",
                border: "4px solid #fff",
              }}
            />
          </div>
        }
        actions={[
          // Like button
          <Button
            type="text"
            onClick={() => setLiked((v) => !v)}
            icon={liked ? <HeartFilled style={{ color: "red", fontSize: 18 }} /> : <HeartOutlined style={{ fontSize: 18 }} />}
          >
            {/* keep the label short */}
            {liked ? "Liked" : "Like"}
          </Button>,

          // Edit button
          <Button type="text" onClick={() => handleEditClick(user)} icon={<EditOutlined />}>
            Edit
          </Button>,

          // Delete button
          <Button type="text" danger onClick={() => handleDeleteClick(user.id)} icon={<DeleteOutlined />}>
            Delete
          </Button>,
        ]}
      >
        <Meta
          avatar={<Avatar src={smallAvatarUrl} />}
          title={<Text strong>{user.name}</Text>}
          description={`@${user.username}`}
        />
        <div style={{ marginTop: 12 }}>
          <Space direction="vertical" size="small">
            <Text><MailOutlined /> {user.email}</Text>
            <Text><PhoneOutlined /> {user.phone}</Text>
            <Text><GlobalOutlined /> {user.website}</Text>
          </Space>
        </div>
      </Card>
    );
  };

  return (
    <div style={{ padding: 20 }}>
      <Title level={2} style={{ textAlign: "center" }}>
        User Profiles
      </Title>

      <Row gutter={[16, 16]}>
        {users.map((user) => (
          <Col xs={24} sm={12} md={8} lg={6} key={user.id}>
            <UserProfileCard user={user} />
          </Col>
        ))}
      </Row>

      {/* Edit modal */}
      <Modal title="Edit User" open={isModalVisible} onCancel={handleModalCancel} footer={null}>
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Form.Item name="name" label="Name" rules={[{ required: true, message: "Please enter a name" }]}>
            <Input prefix={<UserOutlined />} />
          </Form.Item>

          <Form.Item name="email" label="Email" rules={[{ required: true, type: "email" }]}>
            <Input prefix={<MailOutlined />} />
          </Form.Item>

          <Form.Item name="phone" label="Phone" rules={[{ required: true }]}>
            <Input prefix={<PhoneOutlined />} />
          </Form.Item>

          <Form.Item name="website" label="Website" rules={[{ required: true }]}>
            <Input prefix={<GlobalOutlined />} />
          </Form.Item>

          <Button type="primary" htmlType="submit" style={{ width: "100%" }}>
            Save
          </Button>
        </Form>
      </Modal>
    </div>
  );
};

export default App;

