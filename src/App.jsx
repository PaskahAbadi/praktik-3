import React from "react";
import "./App.css";

const users = [
  { name: "Paskah Abadi Simanullang", email: "paskahsimanullang24@gmial.com", role: "Admin" },
  { name: "Sari Dewi", email: "sari@example.com", role: "User" },
  { name: "Budi Santoso", email: "budi@example.com", role: "Moderator" },
];

const products = [
  {
    category: "ELECTRONICS",
    name: "Laptop ASUS VivoBook",
    price: "Rp 8.500.000",
    img: "https://cdn-icons-png.flaticon.com/512/1055/1055687.png",
    stock: true,
  },
  {
    category: "ELECTRONICS",
    name: "Smartphone Samsung A54",
    price: "Rp 4.200.000",
    img: "https://www.tokopda.com/uploads/products/res_SGA545GAW-C.jpg",
    stock: false,
  },
  {
    category: "BOOKS",
    name: "Buku Pemrograman React",
    price: "Rp 150.000",
    img: "https://cdn-icons-png.flaticon.com/512/2232/2232688.png",
    stock: true,
  },
  {
    category: "ELECTRONICS",
    name: "Mouse Wireless Logitech",
    price: "Rp 350.000",
    img: "https://els.id/wp-content/uploads/2024/11/Logitech-M196-7.png",
    stock: true,
  },
];

function App() {
  return (
    <div className="App">
      {/* Header */}
      <header className="App-header">
        <h1>Demo Komponen React dengan Props</h1>
        <p>Pemrograman Web Modern - Pertemuan 3</p>
        <div className="admin-badge">
          <img
            src="https://cdn-icons-png.flaticon.com/512/2922/2922506.png"
            alt="Admin"
          />
          <span>Halo, Paskah Ganteng</span>
        </div>
      </header>

      <main className="App-main">
        {/* Manajemen Pengguna */}
        <section className="section">
          <h2>Manajemen Pengguna ({users.length} users)</h2>
          <button className="btn btn-green">+ Tambah User</button>
          <div className="user-list">
            {users.map((user, index) => (
              <div className="user-card" key={index}>
                <div className="user-info">
                  <img
                    src="https://cdn-icons-png.flaticon.com/512/456/456212.png"
                    alt="User"
                  />
                  <div>
                    <h3>{user.name}</h3>
                    <p>{user.email}</p>
                  </div>
                </div>
                <span className={`role ${user.role.toLowerCase()}`}>
                  {user.role}
                </span>
                <div className="user-actions">
                  <button className="btn btn-gray">Edit</button>
                  <button className="btn btn-gray">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Katalog Produk */}
        <section className="section">
          <h2>Katalog Produk</h2>
          <button className="btn btn-blue">+ Tambah Produk</button>

          <h3 className="product-title">
            Daftar Produk ({products.length} items)
          </h3>
          <div className="product-list">
            {products.map((item, index) => (
              <div className="product-card" key={index}>
                <img src={item.img} alt={item.name} />
                <p className="category">{item.category}</p>
                <h4>{item.name}</h4>
                <p className="price">{item.price}</p>
                {item.stock ? (
                  <button className="btn btn-green">
                    Tambah ke Keranjang
                  </button>
                ) : (
                  <button className="btn btn-gray">Stok Habis</button>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
