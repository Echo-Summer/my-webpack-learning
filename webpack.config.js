const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const { CleanWebpackPlugin } = require("clean-webpack-plugin");

module.exports = {
  // 入口文件
  entry: "./src/index.js",

  //输出配置
  output: {
    filename: "bundle.[contenthash].js", // 添加哈希值用于缓存
    path: path.resolve(__dirname, "dist"),
    clean: true, // webpack 5的新特性，自动清理输出目录
  },

  //模式
  mode: "development",

  //开发工具，用于调试
  devtool: "inline-source-map",

  //模块规则
  module: {
    rules: [
      {
        test: /\.css$/i,
        use: ["style-loader", "css-loader"],
      },
      {
        test: /\.(png|svg|jpg|jpeg|gif)$/i,
        type: "asset/resource",
      },
      {
        test: /\.(woff|woff2|eot|ttf|otf)$/i,
        type: "asset/resource",
      },
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: {
          loader: "babel-loader",
          options: {
            presets: ["@babel/preset-env"],
          },
        },
      },
    ],
  },

  // 插件
  plugins: [
    new CleanWebpackPlugin(),
    new HtmlWebpackPlugin({
      template: "./public/index.html",
      title: "Webpack练习项目",
    }),
  ],

  // 开发服务器配置
  devServer: {
    static: "./dist",
    hot: true,
    open: true,
    port: 3000,
    compress: true,
  },
};
