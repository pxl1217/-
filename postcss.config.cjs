// 新写法：使用独立的 @tailwindcss/postcss 插件
module.exports = {
  plugins: {
    tailwindcss: {}, // 旧版本可直接使用
    autoprefixer: {}, // 保留 autoprefixer（通常与 Tailwind 配合使用）
  },
};