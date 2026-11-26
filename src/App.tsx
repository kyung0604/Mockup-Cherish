import { useEffect } from 'react'
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { StorefrontLayout } from './components/Storefront'
import { CartProvider } from './context/CartContext'
import { StoreOperationsProvider } from './context/StoreOperationsContext'
import { CartPage } from './pages/CartPage'
import { CatalogPage } from './pages/CatalogPage'
import { HomePage } from './pages/HomePage'
import { AboutPage, CheckoutPage, ContactPage, OrdersPage, PromoPage } from './pages/InfoPages'
import { KasirPosPage } from './pages/KasirPosPage'
import { ProductDetailPage } from './pages/ProductDetailPage'
import { StaffFinancePage } from './pages/StaffFinancePage'
import { StaffKitchenPage } from './pages/StaffKitchenPage'
import { StaffLoginPage } from './pages/StaffLoginPage'
import { StaffMasterPage } from './pages/StaffMasterPage'
import { StaffOnlineOrdersPage } from './pages/StaffOnlineOrdersPage'
import { StaffPortalLayout } from './pages/StaffPortalLayout'
import { StaffSettingsPage } from './pages/StaffSettingsPage'
import { StaffShippingPage } from './pages/StaffShippingPage'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function App() {
  return (
    <HashRouter>
      <StoreOperationsProvider>
        <CartProvider>
          <ScrollToTop />
          <Routes>
            {/* Public Customer Storefront */}
            <Route element={<StorefrontLayout />}>
              <Route index element={<HomePage />} />
              <Route path="menu" element={<CatalogPage />} />
              <Route path="produk" element={<Navigate to="/menu" replace />} />
              <Route path="menu/:slug" element={<ProductDetailPage />} />
              <Route path="cart" element={<CartPage />} />
              <Route path="checkout" element={<CheckoutPage />} />
              <Route path="orders" element={<OrdersPage />} />
              <Route path="promo" element={<PromoPage />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="contact" element={<ContactPage />} />
            </Route>

            {/* Protected Internal Staff Portal (Not linked in Storefront) */}
            <Route path="staff/login" element={<StaffLoginPage />} />
            <Route path="staff" element={<StaffPortalLayout />}>
              <Route index element={<Navigate to="/staff/kasir" replace />} />
              <Route path="kasir" element={<KasirPosPage />} />
              <Route path="pesanan" element={<StaffOnlineOrdersPage />} />
              <Route path="dapur" element={<StaffKitchenPage />} />
              <Route path="pengiriman" element={<StaffShippingPage />} />
              <Route path="master" element={<StaffMasterPage />} />
              <Route path="keuangan" element={<StaffFinancePage />} />
              <Route path="pengaturan" element={<StaffSettingsPage />} />
            </Route>

            <Route path="admin/*" element={<Navigate to="/staff/login" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </CartProvider>
      </StoreOperationsProvider>
    </HashRouter>
  )
}

export default App
