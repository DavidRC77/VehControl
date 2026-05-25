export const metadata = {
  title: 'Bitácora',
  description: 'Aplicación de Bitácora',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
