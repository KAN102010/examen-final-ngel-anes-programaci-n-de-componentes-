import React, { useRef, useState } from 'react'
import { Form, Button, Alert, Row, Col } from 'react-bootstrap'
import SimpleReactValidator from 'simple-react-validator'
import { db, storage } from '../firebase'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'

function FormPage() {
  const [, forceUpdate] = useState()
  const validator = useRef(
    new SimpleReactValidator({
      messages: {
        required: 'Este campo es obligatorio',
        email: 'Debe ser un correo válido',
      },
    }),
  )
  const [formData, setFormData] = useState({
    nombre: '',
    correo: '',
    comentario: '',
  })
  const [imageFile, setImageFile] = useState(null)
  const [status, setStatus] = useState({ type: '', message: '' })
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleFileChange = (e) => {
    setImageFile(e.target.files[0] ?? null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus({ type: '', message: '' })

    if (!validator.current.allValid()) {
      validator.current.showMessages()
      forceUpdate({})
      return
    }

    try {
      setSubmitting(true)
      let imageUrl = ''

      if (imageFile) {
        const storageRef = ref(
          storage,
          `formularios/${Date.now()}-${imageFile.name}`,
        )
        await uploadBytes(storageRef, imageFile)
        imageUrl = await getDownloadURL(storageRef)
      }

      await addDoc(collection(db, 'formularios'), {
        ...formData,
        imageUrl,
        createdAt: serverTimestamp(),
      })

      setStatus({
        type: 'success',
        message: 'Formulario enviado y guardado correctamente en Firestore.',
      })
      setFormData({ nombre: '', correo: '', comentario: '' })
      setImageFile(null)
      validator.current.hideMessages()
    } catch (error) {
      console.error(error)
      setStatus({
        type: 'danger',
        message:
          'Ocurrió un error al guardar la información. Revisa la consola y tu configuración de Firebase.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Row className="justify-content-center">
      <Col md={8}>
        <h2 className="mb-4">Ejercicio 2 - Formulario con Firebase</h2>
        {status.message && (
          <Alert variant={status.type}>{status.message}</Alert>
        )}
        <Form onSubmit={handleSubmit} noValidate>
          <Form.Group className="mb-3">
            <Form.Label>Nombre completo</Form.Label>
            <Form.Control
              type="text"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              onBlur={() => validator.current.showMessageFor('nombre')}
            />
            <div className="text-danger">
              {validator.current.message(
                'nombre',
                formData.nombre,
                'required|min:3',
              )}
            </div>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Correo electrónico</Form.Label>
            <Form.Control
              type="email"
              name="correo"
              value={formData.correo}
              onChange={handleChange}
              onBlur={() => validator.current.showMessageFor('correo')}
            />
            <div className="text-danger">
              {validator.current.message(
                'correo',
                formData.correo,
                'required|email',
              )}
            </div>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Comentario</Form.Label>
            <Form.Control
              as="textarea"
              rows={4}
              name="comentario"
              value={formData.comentario}
              onChange={handleChange}
              onBlur={() => validator.current.showMessageFor('comentario')}
            />
            <div className="text-danger">
              {validator.current.message(
                'comentario',
                formData.comentario,
                'required|min:10',
              )}
            </div>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Imagen opcional (se guarda en Storage)</Form.Label>
            <Form.Control type="file" onChange={handleFileChange} />
          </Form.Group>

          <Button type="submit" disabled={submitting}>
            {submitting ? 'Enviando...' : 'Enviar formulario'}
          </Button>
        </Form>
      </Col>
    </Row>
  )
}

export default FormPage