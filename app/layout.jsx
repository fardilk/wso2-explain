import { Footer, Layout, Navbar } from 'nextra-theme-docs'
import { Head } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import 'nextra-theme-docs/style.css'
import './globals.css'

export const metadata = {
  title: 'SPLP Knowledge Base',
  description: 'Panduan belajar WSO2 dan ekosistem SPLP — dari awam sampai paham',
}

export default async function RootLayout({ children }) {
  const pageMap = await getPageMap()
  return (
    <html lang="id" suppressHydrationWarning>
      <Head />
      <body>
        <Layout
          navbar={
            <Navbar
              logo={<span style={{ fontWeight: 700 }}>SPLP Knowledge Base</span>}
            />
          }
          footer={
            <Footer>
              <span>SPLP Learning — WSO2, Kafka, Kubernetes & more</span>
            </Footer>
          }
          pageMap={pageMap}
          docsRepositoryBase="https://github.com/fardilk/wso2-explain"
          editLink={null}
          feedback={{ content: 'Contribute on GitHub →', labels: 'contribution' }}
        >
          {children}
        </Layout>
      </body>
    </html>
  )
}
