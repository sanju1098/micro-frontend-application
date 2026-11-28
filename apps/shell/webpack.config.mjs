import { readFileSync } from 'node:fs';
import path from 'node:path';
import HtmlWebpackPlugin from 'html-webpack-plugin';
import MiniCssExtractPlugin from 'mini-css-extract-plugin';
import webpack from 'webpack';

const { ModuleFederationPlugin } = webpack.container;
const { dependencies: deps } = JSON.parse(
  readFileSync(new URL('./package.json', import.meta.url), 'utf8'),
);

// Defaults must match PORTS in packages/shared/src/contract/ports.ts.
// On Vercel (VERCEL=1), a missing or malformed URL fails the build instead of pointing at localhost.
const remoteUrl = (envName, port) => {
  const value = process.env[envName]?.trim().replace(/\/+$/, '');

  if (value) {
    if (!/^https?:\/\//.test(value)) {
      throw new Error(`${envName} must start with https:// (got "${value}")`);
    }
    return value;
  }

  if (process.env.VERCEL) throw new Error(`${envName} must be set for builds on Vercel`);
  return `http://localhost:${port}`;
};

export default (_env, argv) => {
  const isProd = argv.mode === 'production';

  return {
    entry: './src/index.ts',
    output: {
      path: path.resolve(import.meta.dirname, 'dist'),
      filename: isProd ? '[name].[contenthash:8].js' : '[name].js',
      publicPath: '/',
      clean: true,
    },
    resolve: { extensions: ['.tsx', '.ts', '.jsx', '.js'] },
    module: {
      rules: [
        {
          // No "include": this must also compile packages/shared, which sits outside apps/shell.
          test: /\.[jt]sx?$/,
          exclude: /node_modules/,
          use: {
            loader: 'babel-loader',
            options: {
              cacheDirectory: true,
              presets: [
                ['@babel/preset-env', { targets: 'defaults' }],
                ['@babel/preset-react', { runtime: 'automatic' }],
                '@babel/preset-typescript',
              ],
            },
          },
        },
        {
          test: /\.css$/,
          use: [
            isProd ? MiniCssExtractPlugin.loader : 'style-loader',
            { loader: 'css-loader', options: { importLoaders: 1 } },
            'postcss-loader',
          ],
        },
      ],
    },
    plugins: [
      new ModuleFederationPlugin({
        name: 'shell',
        remotes: {
          product: `product@${remoteUrl('PRODUCT_URL', 3001)}/remoteEntry.js`,
          cart: `cart@${remoteUrl('CART_URL', 3002)}/remoteEntry.js`,
          orders: `orders@${remoteUrl('ORDERS_URL', 3003)}/remoteEntry.js`,
          user: `user@${remoteUrl('USER_URL', 3004)}/remoteEntry.js`,
        },
        shared: {
          react: { singleton: true, requiredVersion: deps.react },
          'react-dom': { singleton: true, requiredVersion: deps['react-dom'] },
          'react-router-dom': { singleton: true, requiredVersion: deps['react-router-dom'] },
        },
      }),
      new HtmlWebpackPlugin({ template: './public/index.html' }),
      ...(isProd ? [new MiniCssExtractPlugin({ filename: '[name].[contenthash:8].css' })] : []),
    ],
    devServer: {
      port: 3000,
      historyApiFallback: true,
      hot: true,
      client: { overlay: { errors: true, warnings: false } },
    },
    devtool: isProd ? 'source-map' : 'eval-cheap-module-source-map',
  };
};
