import { Layout, Menu } from "antd";
import { Link, useLocation } from "react-router-dom";
import { AppstoreOutlined, BarsOutlined } from "@ant-design/icons";

const { Header, Content, Sider } = Layout;

export default function MainLayout({ children }) {
  const location = useLocation();

  const menuItems = [
    {
      key: "/",
      icon: <AppstoreOutlined />,
      label: <Link to="/">Categories</Link>,
    },
    {
      key: "/subcategories",
      icon: <BarsOutlined />,
      label: <Link to="/subcategories">Sub-Categories</Link>,
    },
  ];

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider width={250} theme="dark">
        <div style={{ 
          height: 32, 
          margin: 16, 
          background: 'rgba(255, 255, 255, 0.3)',
          borderRadius: 6,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontWeight: 'bold'
        }}>
          Admin Panel
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
        />
      </Sider>
      <Layout>
        <Header style={{ 
          padding: 0, 
          background: '#fff',
          paddingLeft: 24,
          display: 'flex',
          alignItems: 'center'
        }}>
          <h2 style={{ margin: 0 }}>E-commerce Admin Panel</h2>
        </Header>
        <Content style={{ 
          margin: '24px 16px',
          padding: 24,
          background: '#fff',
          borderRadius: 6
        }}>
          {children}
        </Content>
      </Layout>
    </Layout>
  );
}
