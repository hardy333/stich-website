import { Route, Routes } from 'react-router-dom'
import { RootLayout } from '@/layout/RootLayout'
import { AboutPage } from '@/pages/AboutPage'
import { ContactPage } from '@/pages/ContactPage'
import { HomePage } from '@/pages/HomePage'
import { ProductionFacilitiesPage } from '@/pages/ProductionFacilitiesPage'
import { ServicesPage } from '@/pages/ServicesPage'
import { ShowcasePage } from '@/pages/ShowcasePage'

export default function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <RootLayout>
            <HomePage />
          </RootLayout>
        }
      />
      <Route
        path="/services"
        element={
          <RootLayout>
            <ServicesPage />
          </RootLayout>
        }
      />
      <Route
        path="/production"
        element={
          <RootLayout>
            <ProductionFacilitiesPage />
          </RootLayout>
        }
      />
      <Route
        path="/about"
        element={
          <RootLayout>
            <AboutPage />
          </RootLayout>
        }
      />
      <Route
        path="/showcase"
        element={
          <RootLayout>
            <ShowcasePage />
          </RootLayout>
        }
      />
      <Route
        path="/contact"
        element={
          <RootLayout>
            <ContactPage />
          </RootLayout>
        }
      />
    </Routes>
  )
}
