import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'JUSTDOWOW — Premium Digital Marketing Agency' },
      {
        name: 'description',
        content:
          'JUSTDOWOW is a premium digital marketing agency creating strategies, content, and campaigns that turn attention into measurable growth.',
      },
      { name: 'theme-color', content: '#050508' },
    ],
    links: [
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="bg-[#050508] text-white overflow-x-hidden">
        {children}
        <Scripts />
      </body>
    </html>
  )
}
