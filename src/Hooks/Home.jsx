import api from '../services/api'
import { regexName, regexEmail, regexCPF } from '../utils/Home'
export async function getUsers(setUser) {
  try {
    const response = await api.get('/users')
    setUser(response.data)
  } catch (error) {
    console.error('Error fetching users:', error)
  }
}

export async function createUser(userData, setUser, id = null) {
  if (regexName(userData.name)) {
    return { success: false, message: 'Please enter a valid name.' }
  }

  if (regexCPF(userData.cpf)) {
    return { success: false, message: 'Please enter a valid CPF.' }
  }

  if (isNaN(userData.age) || userData.age <= 0 || userData.age > 130) {
    return { success: false, message: 'Please enter a valid age.' }
  }

  if (regexEmail(userData.email)) {
    return { success: false, message: 'Please enter a valid email.' }
  }

  const savedUser = {
    name: userData.name,
    cpf: userData.cpf.replace(/\D/g, ''),
    age: parseInt(userData.age, 10),
    email: userData.email
  }

  try {
    if (id) {
      await api.patch(`/users/${id}`, savedUser)
      setUser(prevUsers => prevUsers.map(user =>
        user._id === id ? { ...user, ...savedUser } : user
      ))
    } else {
      const response = await api.post('/users', savedUser)
      setUser(prevUsers => [
        ...prevUsers,
        { ...savedUser, _id: response.data.userId }
      ])
    }

    return { success: true }
  } catch (error) {
    console.error(`Error ${id ? 'editing' : 'creating'} user:`, error)
    return {
      success: false,
      message: `Could not ${id ? 'update' : 'create'} the user.`
    }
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