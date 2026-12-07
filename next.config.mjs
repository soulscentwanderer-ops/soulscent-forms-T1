/**
 * 2026-12-07 停用：香遇記錄與嗅覺肖像報告搬到官網會員系統（soulscent.art/portrait/record/），
 * 資料改存官網資料庫、不再寫 Notion；策展師工作台改在官網後台 /admin/portraits/（要管理員登入）。
 * 這個專案的所有網址（含 /curator、/report 與 /api/*）一律轉到官網的新記錄頁，
 * 舊 QR code 與 report.soulscent.art 的連結都還能用。
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/:path*',
        destination: 'https://soulscent.art/portrait/record/',
        permanent: false,
      },
    ]
  },
}

export default nextConfig
