import React from 'react'
import { Row, Col } from 'react-bootstrap'
import ProductItem from './ProductItem'

// Ejercicio 1:
// Componente de CLASE usando state y this.setState
// para listar productos con map() y comunicarse con el componente hijo.

class ProductList extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      products: [
        {
          id: 1,
          name: 'Teclado mecánico',
          price: 29990,
          description: 'Teclado mecánico retroiluminado ideal para programar.',
        },
        {
          id: 2,
          name: 'Mouse gamer',
          price: 19990,
          description: 'Mouse con alta precisión y varios DPI configurables.',
        },
        {
          id: 3,
          name: 'Monitor 24"',
          price: 129990,
          description: 'Monitor Full HD para trabajar y estudiar cómodamente.',
        },
      ],
    }
  }

  render() {
    const { onAddToCart } = this.props

    return (
      <>
        <h1 className="mb-4">Listado de productos</h1>
        <Row xs={1} md={3} className="g-4">
          {this.state.products.map((product) => (
            <Col key={product.id}>
              <ProductItem product={product} onAddToCart={onAddToCart} />
            </Col>
          ))}
        </Row>
      </>
    )
  }
}

export default ProductList