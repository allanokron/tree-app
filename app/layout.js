export const metadata = {
  title: 'Árvore',
  description: 'Uma página com uma foto de árvore',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
