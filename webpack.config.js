/**
 * Webpack client-side config file
 */
const path = require('path')
const dotenv = require('dotenv')
const webpack = require('webpack')
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin')
const MiniCssExtractPlugin = require('mini-css-extract-plugin')
const TerserPlugin = require('terser-webpack-plugin')

dotenv.config()
const isProd = process.env.NODE_ENV === 'production'

// dev server and globals styles
const serverHost = '0.0.0.0'
const serverPort = 8085
const basePath = path.join(__dirname, '/')
const appEntry = './src/app.js'
const bundleDir = './public/bundles/'

// webpack config
module.exports = {
  entry: {
    app: appEntry,
  },

  output: {
    path: basePath,
    filename: path.join(bundleDir, '[name].min.js'),
  },

  module: {
    rules: [
      {
        test: /\.(jpe?g|png|gif|svg|map|css|eot|woff|woff2|ttf)$/,
        loader: 'url-loader',
      },
      {
        test: /\.scss$/i,
        exclude: /node_modules/,
        use: [
          MiniCssExtractPlugin.loader,
          // Translates CSS into CommonJS
          { loader: 'css-loader', options: { url: false, sourceMap: true } },
          // Compiles Sass to CSS
          {
            loader: 'sass-loader',
            options: {
              implementation: require('sass'),
              sourceMap: true,
            },
          },
        ],
      },
      {
        test: /\.js(\?.*)?$/i,
        exclude: /node_modules/,
        loader: 'babel-loader',
      },
    ],
  },

  plugins: [
    new webpack.DefinePlugin({
      'process.env.AZURACAST_API_KEY': JSON.stringify(process.env.AZURACAST_API_KEY || ''),
    }),
    new MiniCssExtractPlugin({
      filename: path.join(bundleDir, '[name].min.css'),
    }),
  ],
  optimization: {
    minimize: true,
    minimizer: [
      // CSS minimizer
      new CssMinimizerPlugin({
        minimizerOptions: {
          preset: [
            'default',
            {
              discardComments: { removeAll: true },
            },
          ],
        },
        minify: CssMinimizerPlugin.cleanCssMinify,
      }),
      // Javascript minimizer
      new TerserPlugin({
        terserOptions: {
          ecma: undefined,
          warnings: false,
          parse: {},
          compress: {},
          mangle: true, // Note `mangle.properties` is `false` by default.
          module: false,
          output: null,
          toplevel: false,
          nameCache: null,
          ie8: false,
          keep_classnames: undefined,
          keep_fnames: false,
          safari10: false,
          format: {
            comments: false,
          },
        },
        extractComments: false,
      }),
    ],
  },

  devServer: {
    host: serverHost,
    port: serverPort,
    static: {
      directory: basePath,
      watch: true,
    },
    compress: true,
    hot: true,
    liveReload: true,
    open: true,
  },

  performance: {
    hints: 'error',
    maxEntrypointSize: 614400,
    maxAssetSize: 614400,
  },
}

if (isProd) {
  module.exports.plugins = (module.exports.plugins || []).concat([
    new webpack.LoaderOptionsPlugin({
      minimize: true,
    }),
  ])
}
