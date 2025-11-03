const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = {
      mode: "production",
      entry: "./src/index.js",
      output: {
        filename: "main.js",
        path: path.resolve(__dirname, "dist"),
        clean: true,
      },
          devtool: "eval-source-map",
       devServer: {
         static: {
           directory: path.resolve(__dirname, "dist"),
         },
         watchFiles: ["src/**/*"],
         open: true,
         hot: true,
         port: 3000,
       },

        plugins: [
          new HtmlWebpackPlugin({
            template: "./src/todo.html",
          }),
        ],
          module: {
    rules: [
      {
        test: /\.css$/i,
        use: ["style-loader", "css-loader"],
      },
      {
        test: /\.html$/i,
        loader: "html-loader",
      },
      {
       test: /\.(png|svg|jpg|jpeg|gif)$/i,
        type: "asset/resource",
      },
    ],
  },
}