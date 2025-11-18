export const metadata = {
  title: 'Rouge & Noire - Logo',
  description: 'Logo design for Rouge & Noire',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}
