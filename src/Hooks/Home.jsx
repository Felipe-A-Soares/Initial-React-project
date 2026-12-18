import api from '../services/api'

export async function getUsers(setUser) {
  try {
    const response = await api.get('/users')
    setUser(response.data)
  } catch (error) {
    console.error('Error fetching users:', error)
  }
}

export async function CreateUser(Name, Age, Email, setUser) {

  if (!Name.current.value || !Age.current.value || !Email.current.value) {
    alert('Please fill in all fields.')
    return
  }

  const newUser = {
    name: Name.current.value,
    age: parseInt(Age.current.value),
    email: Email.current.value
  }
  Name.current.value = ''
  Age.current.value = ''
  Email.current.value = ''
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
    await api.patch(`/users/${id}`, { active: false })
    setUser(prevUsers => prevUsers.filter(user => user._id !== id))
  } catch (error) {
    console.error('Error deleting user:', error)
  }
}