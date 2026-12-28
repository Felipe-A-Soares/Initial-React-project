import { useEffect, useState } from 'react'
import { getUsers, createUser as createUserRequest, updateUser as updateUserRequest, deactivateUser} from '../services/api'
import { deleteUser as deleteUserRequest } from '../services/api'

export function useUsers() {
  const [users, setUsers] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {

    let ignore = false

    async function loadUsers() {
      try {
        const fetchedUsers = await getUsers()
        setUsers(fetchedUsers)
        setIsLoading(false)
      } catch (requestError) {
        console.error('Error fetching users:', requestError)
        setError('Unable to fetch users.')
        setIsLoading(false)
      }
    }

    loadUsers()

    return () => ignore = true
  }, [])

  async function createUser(userData) {
    try {
      const response = await createUserRequest(userData)
      setUsers(previousUsers => [ ...previousUsers, { ...userData, _id: response.userId }])
      setError(null)
      return true
    } catch (requestError) {
      console.error('Error creating user:', requestError)
      setError('Unable to create user.')
      return false
    }
  }

  async function updateUser(id, userData) {
    try {
      await updateUserRequest(id, userData)
      setUsers(previousUsers => previousUsers.map(user => user._id === id ? { ...user, ...userData } : user))
      setError(null)
      return true
    } catch (requestError) {
      console.error('Error updating user:', requestError)
      setError('Unable to update user.')
      return false
    }
  }

  async function deleteUser(id) {
    try {
      await deleteUserRequest(id)
      //await deactivateUser(id)
      setUsers(previousUsers =>
        previousUsers.filter(user => user._id !== id)
      )
      setError(null)
      return true
    } catch (requestError) {
      console.error('Error deleting user:', requestError)
      setError('Unable to delete user.')
      return false
    }
  }

  return { users, isLoading, error, createUser, updateUser, deleteUser}}
