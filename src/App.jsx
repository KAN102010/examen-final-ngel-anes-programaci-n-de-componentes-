import React from 'react'
import { Container, Navbar, Nav } from 'react-bootstrap'
import { Routes, Route, Link } from 'react-router-dom'

import ProductList from './components/ProductList'
import Cart from './components/Cart'
import FormPage from './pages/FormPage'
import LoginPage from './pages/LoginPage'   
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  const [cartItems, setCartItems] = React.useState([])

  const handleAddToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((p) => p.id === product.id)
      if (existing) {
        return prev.map((p) =>
          p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p
        )
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  const handleClearCart = () => {
    setCartItems([])
  }

  return (
    <>
      <Navbar bg="dark" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand as={Link} to="/">
            Examen React - Ángel Anes
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link as={Link} to="/">Productos</Nav.Link>
              <Nav.Link as={Link} to="/form">Formulario</Nav.Link>
              <Nav.Link as={Link} to="/login">Login</Nav.Link>
            </Nav>

            <Cart items={cartItems} onClear={handleClearCart} />
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container className="my-4">
        <Routes>
          {/* Login público */}
          <Route path="/login" element={<LoginPage />} />

          {/* Form protegido */}
          <Route
            path="/form"
            element={
              <ProtectedRoute>
                <FormPage />
              </ProtectedRoute>
            }
          />

          {/* Productos (inicio) */}
          <Route
            path="/"
            element={<ProductList onAddToCart={handleAddToCart} />}
          />
        </Routes>
      </Container>
    </>
  )
}

export default App
