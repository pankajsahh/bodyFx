const path = require("path");
const webpack = require("webpack");

const TerserPlugin = require("terser-webpack-plugin");
const common = require("./webpack.js");
const { merge } = require("webpack-merge");
const CopyWebpackPlugin = require("copy-webpack-plugin");

module.exports = merge(common, {
  mode: "production",
  // entry: '',
  output: {
    filename: "build.js",
    path: path.resolve(__dirname, "./dist/"),
  },

  plugins: [
    new CopyWebpackPlugin(
      {
        patterns: [
          {
            from: "./src/index.html",
            to: "./index.html",
          },
        ],
      },
      { copyUnmodified: true }
    ),
  ],
   plugins: [
      new CopyWebpackPlugin(
        {
          patterns: [
            {
              context: "./src/",
              from: "./assets/**/*",
              to: path.resolve(__dirname, "./dist/"),
              force: true,
            },
            {
              context: "./src/",
              from: "./font.css",
              to: path.resolve(__dirname, "./dist/"),
              force: true,
            },
            {
              context: "./src/",
              from: "./splash.mp4",
              to: path.resolve(__dirname, "./dist/"),
              force: true,
            },
            {
              context: "./src/",
              from: "./lib/**.*",
              to: path.resolve(__dirname, "./dist/"),
              force: true,
            },
          ],
        },
        { copyUnmodified: true }
      ),
    ],
  optimization: {
    minimizer: [ new TerserPlugin()],
  },
});
