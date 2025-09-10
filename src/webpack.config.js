module.exports = {
    module: {
      rules: [
        {
          test: /\.scss$/, // This tells Webpack to handle `.scss` files.
          use: [
            'style-loader', // Injects CSS into the DOM.
            'css-loader',   // Resolves CSS imports.
            {
              loader: 'resolve-url-loader', // Resolves relative paths in `url()` in SCSS files.
              options: {
                sourceMap: true, // Ensures proper mapping of styles back to the source SCSS file.
              },
            },
            {
              loader: 'sass-loader', // Compiles SCSS to CSS.
              options: {
                sourceMap: true, // Required for `resolve-url-loader` to work correctly.
              },
            },
          ],
        },
      ],
    },
  };
  