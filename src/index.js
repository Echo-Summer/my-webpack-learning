import "./styles/main.css";

import { sayHello, getCurrentTime } from "./modules/greeting";

import logoImg from "./assets/images/summer.jpg";

// 创建应用
function createApp() {
  const app = document.createElement("div");
  app.className = "container";

  // 创建logo
  const logo = document.createElement("img");
  logo.src = logoImg;
  logo.className = "logo";
  logo.alt = "Logo";

  // 创建标题
  const title = document.createElement("h1");
  title.textContent = "Webpack练习项目";

  // 创建问候语
  const greeting = document.createElement("div");
  greeting.className = "greeting";
  greeting.textContent = sayHello("开发者");

  // 创建时间显示
  const timeDisplay = document.createElement("div");
  timeDisplay.className = "time";
  timeDisplay.textContent = `当前时间: ${getCurrentTime()}`;

  // 创建按钮
  const button = document.createElement("button");
  button.textContent = "更新时间";
  button.addEventListener("click", () => {
    timeDisplay.textContent = `当前时间: ${getCurrentTime()}`;
  });

  // 组装应用
  app.appendChild(logo);
  app.appendChild(title);
  app.appendChild(greeting);
  app.appendChild(timeDisplay);
  app.appendChild(button);

  return app;
}

// 初始化应用
document.addEventListener("DOMContentLoaded", () => {
  document.body.appendChild(createApp());
});

// 输出一些信息到控制台
console.log("🎉 Webpack应用启动成功!");
console.log("📦 模块已成功加载");
