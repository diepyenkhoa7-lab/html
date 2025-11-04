import React, { useState } from "react";

const Home = () => {
  const str = "BLACKPINK MEMBERS 💗";

  // Biến thường: danh sách tên thành viên
  const thanhvien = ["Jisoo", "Jennie", "Rosé", "Lisa"];

  // Biến thường: danh sách thành viên với thông tin chi tiết
  const ds2 = [
    { id: "001", ten: "Jisoo", vaiTro: "Visual, Vocal", quocTich: "Hàn Quốc", solo: false },
    { id: "002", ten: "Jennie", vaiTro: "Main Rapper, Vocal", quocTich: "Hàn Quốc", solo: true },
    { id: "003", ten: "Rosé", vaiTro: "Main Vocal", quocTich: "New Zealand", solo: true },
    { id: "004", ten: "Lisa", vaiTro: "Main Dancer, Rapper", quocTich: "Thái Lan", solo: true },
  ];

  // State: danh sách thành viên có thể sửa đổi
  const [bpList, setBpList] = useState([
    { id: "101", ten: "Jisoo", vaiTro: "Visual, Vocal", quocTich: "Hàn Quốc", solo: true },
    { id: "102", ten: "Jennie", vaiTro: "Main Rapper", quocTich: "Hàn Quốc", solo: true },
    { id: "103", ten: "Rosé", vaiTro: "Main Vocal", quocTich: "New Zealand", solo: true },
    { id: "104", ten: "Lisa", vaiTro: "Main Dancer, Rapper", quocTich: "Thái Lan", solo: true },
  ]);

  // Ô nhập tên mới
  const [tenMoi, setTenMoi] = useState("");

  // Hàm cập nhật thông tin trong bpList
  const handleChange = (id, field, value) => {
    setBpList((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  // Hàm sửa tên thành viên
  const suaTen = (id) => {
    if (!tenMoi.trim()) {
      alert("Vui lòng nhập tên mới!");
      return;
    }
    setBpList((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, ten: tenMoi } : item
      )
    );
    setTenMoi("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>{str}</h2>

      {/* Danh sách cơ bản */}
      <div>
        <p>Danh sách thành viên (biến thường)</p>
        {thanhvien.map((tv, index) => (
          <p key={index}>🌸 {tv}</p>
        ))}
      </div>

      {/* Bảng ds2 (biến thường) */}
      <div style={{ marginTop: "20px" }}>
        <p>BẢNG THÔNG TIN THÀNH VIÊN (biến thường)</p>
        <table border="1" cellPadding="5">
          <thead>
            <tr>
              <td>ID</td>
              <td>Tên</td>
              <td>Vai trò</td>
              <td>Quốc tịch</td>
              <td>Solo</td>
              <td>Sửa</td>
            </tr>
          </thead>
          <tbody>
            {ds2.map((tv) => (
              <tr key={tv.id}>
                <td>{tv.id}</td>
                <td><input type="text" value={tv.ten} readOnly /></td>
                <td>{tv.vaiTro}</td>
                <td>{tv.quocTich}</td>
                <td><input type="checkbox" checked={tv.solo} readOnly /></td>
                <td>
                  <input
                    type="button"
                    value="Sửa"
                    onClick={() => alert("Vì đây là biến thường nên UI không cập nhật!")}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <small>⚠️ Vì đây là biến thường, React sẽ không render lại khi thay đổi.</small>
      </div>

      {/* Bảng bpList (state) */}
      <div style={{ marginTop: "30px" }}>
        <p>BẢNG THÔNG TIN THÀNH VIÊN (state)</p>

        {/* Ô nhập tên mới */}
        <div style={{ marginBottom: "10px" }}>
          <label>Nhập tên mới: </label>
          <input
            type="text"
            value={tenMoi}
            onChange={(e) => setTenMoi(e.target.value)}
            placeholder="Nhập tên muốn đổi..."
          />
        </div>

        <table border="1" cellPadding="5">
          <thead>
            <tr>
              <td>ID</td>
              <td>Tên</td>
              <td>Vai trò</td>
              <td>Quốc tịch</td>
              <td>Solo</td>
              <td>Sửa tên</td>
            </tr>
          </thead>
          <tbody>
            {bpList.map((tv) => (
              <tr key={tv.id}>
                <td>{tv.id}</td>
                <td>
                  <input
                    type="text"
                    value={tv.ten}
                    onChange={(e) => handleChange(tv.id, "ten", e.target.value)}
                  />
                </td>
                <td>{tv.vaiTro}</td>
                <td>{tv.quocTich}</td>
                <td>
                  <input
                    type="checkbox"
                    checked={tv.solo}
                    onChange={(e) => handleChange(tv.id, "solo", e.target.checked)}
                  />
                </td>
                <td>
                  <input type="button" value="Sửa" onClick={() => suaTen(tv.id)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <small>💡 Vì bpList là state, mọi thay đổi sẽ cập nhật giao diện ngay lập tức.</small>
      </div>
    </div>
  );
};

export default Home;
