import { useEffect, useRef, useState } from 'react'
import api from '../services/api'
import { regexName, regexEmail, regexCPF } from '../utils/Home'

export function usePicturePreview() {
  const [picturePreview, setPicturePreview] = useState('')
  const PictureInput = useRef()

  useEffect(() => {
    return () => {
      if (picturePreview) {
        URL.revokeObjectURL(picturePreview)
      }
    }
  }, [picturePreview])

  const handlePictureChange = (event) => {
    const file = event.currentTarget.files?.[0]

    if (file) {
      setPicturePreview(URL.createObjectURL(file))
    } else {
      setPicturePreview('')
    }
  }

  const handlePictureClick = () => {
    if (picturePreview) {
      if (window.confirm('Remove the selected picture?')) {
        setPicturePreview('')
        PictureInput.current.value = ''
      }
      return
    }

    PictureInput.current.click()
  }

  return {
    picturePreview,
    PictureInput,
    handlePictureChange,
    handlePictureClick
  }
}

export async function getUsers(setUser) {
  try {
    const response = await api.get('/users')
    setUser(response.data)
  } catch (error) {
    console.error('Error fetching users:', error)
  }
}

export async function createUser(name, cpf, age, email, setUser) {

  if (regexName(name.current.value)){
    alert('Please enter a valid name.')
    return
  }

  if(regexCPF(cpf.current.value)){
    alert('Please enter a valid CPF.')
    return
  }

  if (isNaN(age.current.value) || age.current.value <= 0 || age.current.value > 120) {
    alert('Please enter a valid age.')
    return
  }

  if (regexEmail(email.current.value)) {
    alert('Please enter a valid email.')
    return
  }

  const newUser = {
    name: name.current.value,
    age: parseInt(age.current.value),
    cpf: cpf.current.value.replace(/\D/g, ''),
    email: email.current.value
  }
  name.current.value = ''
  cpf.current.value = ''
  age.current.value = ''
  email.current.value = ''
  try {
    const response = await api.post('/users', newUser)
    setUser(prevUsers => [...prevUsers,{ ...newUser, _id: response.data.userId }
    ])
    return true
  } catch (error) {
    console.error('Error creating user:', error)
    return false
  }

  
}

export async function deleteUser(id, setUser) {
  
  try {
    //await api.delete(`/users/${id}`)
    await api.patch(`/users/${id}`, { active: false })
    setUser(prevUsers => prevUsers.filter(user => user._id !== id))
  } catch (error) {
    console.error('Error deleting user:', error)
  }
}

export const formatCPF = (value) => {
    const digits = String(value ?? '').replace(/\D/g, '').slice(0, 11)

    return digits
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d{1,2})$/, '$1-$2')
}

export const handleCPFInput = (event) => {
    event.currentTarget.value = formatCPF(event.currentTarget.value)
}