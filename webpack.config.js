const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const CopyWebpackPlugin = require("copy-webpack-plugin");
const { kix } = require("kix/webpack");
const { DefinePlugin } = require("webpack");

module.exports = function (env, argv) {
  const getOption = (name) => env?.[name] || argv?.[name];

  const isEnvDevelopment = getOption("mode") === "development";
  const publicDirectory = path.resolve(__dirname, "public");
  const outputDirectory = path.resolve(__dirname, getOption("outDir") || "dist");
  const indexHtmlFile = path.resolve(__dirname, "index.html");
  const devPort = parseInt(getOption("port")) || 2206;
  // Where the site is served: "/" locally, "/KIX.Doc/" on GitHub Pages (set by the deploy workflow).
  const base = ("/" + (process.env.BASE_PATH || "/") + "/").replace(/\/+/g, "/");
  const site = (process.env.SITE_URL || "https://generalsimus.github.io").replace(/\/$/, "");

  return {
    entry: {
      index: "./src/index.tsx",
    },
    module: {
      rules: [
        {
          test: /.(s?c|sa)ss$/i,
          use: [
            { loader: "style-loader" },
            {
              loader: "css-loader",
              options: {
                sourceMap: isEnvDevelopment,
                // for use css modules names 'import module from "./style.css"'
                // modules: true,
                url: true,
                import: true,
              },
            },
            { loader: "postcss-loader" },
            { loader: "sass-loader" },
          ],
        }
      ],
    },
    resolve: {
      extensions: [".tsx", ".ts", ".js", ".jsx", ".json"],
    },
    output: {
      filename: "[chunkhash].bundle.js",
      path: outputDirectory,
      clean: true,
      asyncChunks: true,
      publicPath: base,
    },
    devServer: {
      static: publicDirectory,
      historyApiFallback: true,
      port: devPort,
      open: true,
      hot: true,
    },
    devtool: isEnvDevelopment ? "source-map" : undefined,
    plugins: [
      // KIX 5: compiles .tsx / .ts (JSX + types) and turns `import Icon from "./icon.svg"` into a component.
      kix({ svg: true }),
      new DefinePlugin({ __BASE__: JSON.stringify(base), __SITE__: JSON.stringify(site) }),
      new HtmlWebpackPlugin({
        template: indexHtmlFile,
        templateParameters: { base, site },
      }),
      new CopyWebpackPlugin({
        patterns: [{ from: publicDirectory, to: outputDirectory }],
      })
    ],
  };
};