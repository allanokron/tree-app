export const metadata = {
  title: 'EcoRecicla - Sistema de Reciclagem',
  description: 'Saiba como e onde reciclar cada tipo de material. Guia completo de reciclagem e sustentabilidade.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body style={{ margin: 0, padding: 0 }}>
        {children}
      </body>
    </html>
  )
}
