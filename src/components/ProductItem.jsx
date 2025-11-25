import React from 'react'
import { Card, Button } from 'react-bootstrap'

function ProductItem({ product, onAddToCart }) {
  const handleClick = () => {
    onAddToCart(product)
  }

  return (
    <Card className="h-100 shadow-sm">
      <Card.Body className="d-flex flex-column">
        <Card.Title>{product.name}</Card.Title>
        <Card.Subtitle className="mb-2 text-muted">
          ${product.price.toLocaleString('es-CL')}
        </Card.Subtitle>
        <Card.Text className="flex-grow-1">{product.description}</Card.Text>
        <Button variant="primary" onClick={handleClick}>
          Agregar al carrito
        </Button>
      </Card.Body>
    </Card>
  )
}

export default ProductItem