import { useState } from "react";

const Trang2 = () => {
  const dssv = [
    {
      id: 1,
      hoten: "Rosé",
      namsinh: "1997",
      email: "roseannapark@gmail.com",
      diachi: "Thành phố Seoul",
      anh: "https://www.ygfamily.com/contents/images/2025/07/rose%28364x364%29_1.jpg",
    },
    {
      id: 2,
      hoten: "Lisa",
      namsinh: "1997",
      email: "lalisa.manoban@gmail.com",
      diachi: "Thái Lan",
      anh: "https://www.ygfamily.com/contents/images/2025/07/lisa%28364x364%29_1.jpg",
    },
    {
      id: 3,
      hoten: "Jennie",
      namsinh: "1996",
      email: "jennie.kim@gmail.com",
      diachi: "Hàn Quốc",
      anh: "https://www.ygfamily.com/contents/images/2025/07/jennie%28364x364%29_1.jpg",
    },
    {
      id: 4,
      hoten: "Jisoo",
      namsinh: "1995",
      email: "kim.jisoo@gmail.com",
      diachi: "Seoul, Hàn Quốc",
      anh: "https://www.ygfamily.com/contents/images/2025/07/jisoo%28364x364%29_1.jpg",
    },
  ];

  const [chitiet, setChitiet] = useState(null);
  const blackpinkGroupImage = "https://www.ygfamily.com/contents/images/2025/07/profile%282560%29_1.jpg";
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        backgroundColor: "#f4f6f8",
        padding: "20px",
      }}
    >
      <img
        src={blackpinkGroupImage}
        alt="Blackpink Group"
        style={{
          width: "100%",
          maxWidth: "1000px",
          height: "auto",
          objectFit: "cover",
          margin: "20px 0",
        }}
      />
      <h2 style={{ marginBottom: "20px", color: "#333" }}>Danh sách thành viên nhóm nhạc BlackPink</h2>

      {/* Danh sách thành viên*/}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: "16px",
          maxWidth: "1000px",
          width: "100%",
        }}
      >
        {dssv.map((sv) => (
          <div
            key={sv.id}
            onClick={() => setChitiet(sv)}
            style={{
              minHeight: "280px",
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "10px",
              textAlign: "center",
              backgroundColor: "#fff",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              transition: "transform 0.2s, box-shadow 0.2s",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.03)";
              e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.1)";
            }}
          >
            <img
              src={sv.anh}
              alt={sv.hoten}
              style={{
                width: "100%",
                height: "140px",
                objectFit: "cover",
                borderRadius: "6px",
              }}
            />
            <h3 style={{ margin: "10px 0 5px" }}>{sv.hoten}</h3>
            <p>{sv.lop}</p>
            <p style={{ color: "#666", fontSize: "14px" }}>{sv.email}</p>
          </div>
        ))}
      </div>

      {/* Popup chi tiết */}
      {chitiet && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 999,
          }}
          onClick={() => setChitiet(null)}
        >
          <div
            style={{
              backgroundColor: "#fff",
              padding: "20px",
              borderRadius: "10px",
              width: "320px",
              textAlign: "center",
              position: "relative",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              style={{
                position: "absolute",
                top: "10px",
                right: "10px",
                background: "transparent",
                border: "none",
                fontSize: "18px",
                cursor: "pointer",
              }}
              onClick={() => setChitiet(null)}
            >
              ✖
            </button>

            <img
              src={chitiet.anh}
              alt={chitiet.hoten}
              style={{
                width: "100%",
                height: "180px",
                objectFit: "cover",
                borderRadius: "8px",
              }}
            />
            <h3 style={{ marginTop: "10px" }}>{chitiet.hoten}</h3>
            <p>Năm Sinh: {chitiet.namsinh}</p>
            <p>Email: {chitiet.email}</p>
            <p>Địa chỉ: {chitiet.diachi}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Trang2;