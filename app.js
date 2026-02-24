require("dotenv").config();
const express = require("express");
const mysql = require("mysql2/promise");
const app = express();
app.use(express.json());

// DB接続プール
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  ssl: { rejectUnauthorized: false },
});

// 接続テスト
app.get("/test", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT 1 + 1 AS result");
    res.json({ message: "接続成功！", result: rows[0].result });
  } catch (err) {
    res.status(500).json({ message: "接続失敗", error: err.message });
  }
});

// ユーザー登録
app.post("/users", async (req, res) => {
  try {
    const { name, password, email, role } = req.body;
    const [result] = await pool.query(
      "INSERT INTO users (name, password, email, role) VALUES (?, ?, ?, ?)",
      [name, password, email, role || "user"],
    );
    res.json({ message: "ユーザー登録成功", id: result.insertId });
  } catch (err) {
    res.status(500).json({ message: "ユーザー登録失敗", error: err.message });
  }
});

// ユーザー一覧取得
app.get("/users", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT id, name, email, role FROM users");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: "取得失敗", error: err.message });
  }
});

// 車登録
app.post("/cars", async (req, res) => {
  try {
    const {
      name,
      number,
      capacity,
      image,
      location,
      unavailable_start,
      unavailable_end,
      is_active,
    } = req.body;
    const [result] = await pool.query(
      "INSERT INTO cars (name, number, capacity, image, location, unavailable_start, unavailable_end, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
      [
        name,
        number,
        capacity,
        image || null,
        location,
        unavailable_start,
        unavailable_end,
        is_active ?? true,
      ],
    );
    res.json({ message: "車登録成功", id: result.insertId });
  } catch (err) {
    res.status(500).json({ message: "車登録失敗", error: err.message });
  }
});

// 車一覧取得
app.get("/cars", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM cars");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: "取得失敗", error: err.message });
  }
});

// 予約登録
app.post("/reservations", async (req, res) => {
  try {
    const { user_id, car_id, start_at, end_at, type } = req.body;
    const [result] = await pool.query(
      "INSERT INTO reservations (user_id, car_id, start_at, end_at, type) VALUES (?, ?, ?, ?, ?)",
      [user_id, car_id, start_at, end_at, type || "normal"],
    );
    res.json({ message: "予約登録成功", id: result.insertId });
  } catch (err) {
    res.status(500).json({ message: "予約登録失敗", error: err.message });
  }
});

// 予約一覧取得
app.get("/reservations", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM reservations");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: "取得失敗", error: err.message });
  }
});

// テストデータ投入（確認用）
app.get("/seed", async (req, res) => {
  try {
    // ユーザー追加
    await pool.query(
      "INSERT INTO users (name, password, email, role) VALUES (?, ?, ?, ?)",
      ["テストユーザー", "password123", "test@example.com", "user"],
    );

    // 車追加
    await pool.query(
      "INSERT INTO cars (name, number, capacity, location, unavailable_start, unavailable_end, is_active) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [
        "アクア",
        "品川 500 あ 1234",
        5,
        "東京都渋谷区",
        "2025-01-01",
        "2025-01-02",
        true,
      ],
    );

    // 予約追加（user_id:1, car_id:1 を使用）
    await pool.query(
      "INSERT INTO reservations (user_id, car_id, start_at, end_at, type) VALUES (?, ?, ?, ?, ?)",
      [1, 1, "2025-02-01 10:00:00", "2025-02-01 18:00:00", "normal"],
    );

    res.json({ message: "テストデータ投入成功！" });
  } catch (err) {
    res
      .status(500)
      .json({ message: "テストデータ投入失敗", error: err.message });
  }
});

// データ確認
app.get("/check", async (req, res) => {
  try {
    const [users] = await pool.query("SELECT id, name, email, role FROM users");
    const [cars] = await pool.query("SELECT * FROM cars");
    const [reservations] = await pool.query("SELECT * FROM reservations");
    res.json({ users, cars, reservations });
  } catch (err) {
    res.status(500).json({ message: "確認失敗", error: err.message });
  }
});

app.listen(3000, () => {
  console.log("サーバー起動: http://localhost:3000");
});
