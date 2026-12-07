import { useEffect, useState } from "react";

export default function App() {
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  const host = window.location.hostname;
  const isCodespace = host.endsWith(".app.github.dev");
  const apiUrl = (port, path) =>
    isCodespace
      ? `https://${host.replace(/-\d+\.app\.github\.dev$/, `-${port}.app.github.dev`)}${path}`
      : `http://localhost:${port}${path}`;

  useEffect(() => {
    fetch(apiUrl(8001, "/api/users")).then(r => r.json()).then(setUsers).catch(() => {});
    fetch(apiUrl(8002, "/api/products")).then(r => r.json()).then(setProducts).catch(() => {});
    fetch(apiUrl(8003, "/api/orders")).then(r => r.json()).then(setOrders).catch(() => {});
  }, []);

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif" }}>
      <h1>Microservice Web App (React 18)</h1>

      <h3>1. Service Laravel (MySQL 8) - Table: user</h3>
      <table border="1" cellPadding="8">
        <thead><tr><th>id</th><th>name</th><th>password</th></tr></thead>
        <tbody>
          {users.map((u, i) => <tr key={i}><td>{u.id}</td><td>{u.name}</td><td>{u.password}</td></tr>)}
        </tbody>
      </table>

      <h3>2. Service Node.js (SQLite) - Table: product</h3>
      <table border="1" cellPadding="8">
        <thead><tr><th>id</th><th>name</th><th>price</th></tr></thead>
        <tbody>
          {products.map((p, i) => <tr key={i}><td>{p.id}</td><td>{p.name}</td><td>{p.price}</td></tr>)}
        </tbody>
      </table>

      <h3>3. Service ASP.NET Core 8 (SQL Server 22) - Table: orders</h3>
      <table border="1" cellPadding="8">
        <thead><tr><th>user_id</th><th>product_id</th><th>quantity</th></tr></thead>
        <tbody>
          {orders.map((o, i) => <tr key={i}><td>{o.user_id}</td><td>{o.product_id}</td><td>{o.quantity}</td></tr>)}
        </tbody>
      </table>
    </div>
  );
}
