import React from 'react'
import { Badge, Button } from 'react-bootstrap'

function Cart({ items, onClear }) {
  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0)
  const totalPrice = items.reduce(
    (acc, item) => acc + item.quantity * item.price,
    0,
  )

  return (
    <div className="d-flex align-items-center gap-2 text-white">
      <span>
        Carrito:{' '}
        <Badge bg="light" text="dark">
          {totalItems}
        </Badge>
      </span>
      <span>${totalPrice.toLocaleString('es-CL')}</span>
      {items.length > 0 && (
        <Button size="sm" variant="outline-light" onClick={onClear}>
          Vaciar
        </Button>
      )}
    </div>
  )
}

export default Cart