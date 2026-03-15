require("dotenv").config();
const express = require("express");
const fs = require("fs");
const path = require("path");
const pool = require("./config/database");

const app = express();
app.use(express.json());

// EJS テンプレートエンジンの設定
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// 静的ファイルの配信
app.use(express.static(path.join(__dirname, "public")));

// ホームページ
app.get("/", (req, res) => {
  res.render("index");
});

// routes フォルダ内のすべての js ファイルを自動読み込み
const routesDir = path.join(__dirname, "routes");
if (fs.existsSync(routesDir)) {
  fs.readdirSync(routesDir).forEach((file) => {
    if (file.endsWith(".js")) {
      const routeName = file.replace(".js", "");
      const route = require(`./routes/${file}`);

      if (routeName === "index") {
        app.use("/", route);
        console.log(`✓ Route loaded: /`);
      } else {
        app.use(`/api/${routeName}`, route);
        console.log(`✓ Route loaded: /api/${routeName}`);
      }
    }
  });
}

app.listen(3000, async () => {
  console.log("サーバー起動: http://localhost:3000");
  // ブラウザを自動で開く
  try {
    const open = await import("open");
    await open.default("http://localhost:3000");
  } catch (err) {
    console.log("ブラウザを開けませんでした:", err.message);
  }
});
