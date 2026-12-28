import { useState } from 'react'
import './styles.css'
import { UseForm } from '../../Hooks/UseForm'
import { UseList } from '../../Hooks/UseList'
import { useUsers } from '../../Hooks/UseUsers'

function Home() {

  const [editingId, setEditingId] = useState(null)
  const {
    users,
    isLoading,
    error,
    createUser,
    updateUser,
    deleteUser
  } = useUsers()

  return (
    <div className="container">
      <UseForm onSubmit={createUser} />

      {error && <p role="alert">{error}</p>}
      {isLoading
        ? <p>Loading users...</p>
        : (
          <UseList
            users={users}
            editingId={editingId}
            onEdit={setEditingId}
            onDelete={deleteUser}
            onUpdate={updateUser}
            onCancelEdit={() => setEditingId(null)}
          />
        )}
    </div>
  )
}

export default Home