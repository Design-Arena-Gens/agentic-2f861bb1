export const metadata = {
  title: 'Monkey Driver - Funny Animation',
  description: 'A hilarious animated scene of a monkey driving and scolding a confused pedestrian',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, overflow: 'hidden' }}>{children}</body>
    </html>
  )
}
