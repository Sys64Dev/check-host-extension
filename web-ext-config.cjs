// Конфигурация web-ext для сборки/подписи/публикации в AMO.
// Позволяет запускать `web-ext lint` и `web-ext sign` прямо из папки проекта:
// служебные файлы (store/, tools/, README, готовый .xpi) в пакет не попадают.
module.exports = {
  sourceDir: '.',
  artifactsDir: 'web-ext-artifacts',
  ignoreFiles: [
    'chrome/**',
    'chrome-store/**',
    'docs/**',
    '.github/**',
    '.gitignore',
    'store/**',
    'tools/**',
    'web-ext-artifacts/**',
    '*.xpi',
    '*.zip',
    '*.md',
    'web-ext-config.cjs',
    '.web-ext-config.cjs'
  ]
};
