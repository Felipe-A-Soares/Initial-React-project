import { useState } from 'react'
import { createUser, formatCPF } from '../../Hooks/Home'

function EditUser({ user, setUser, onCancel }) {
  const [editedUser, setEditedUser] = useState({
    name: user.name,
    cpf: formatCPF(user.cpf),
    age: String(user.age),
    email: user.email
  })
  const [isSaving, setIsSaving] = useState(false)

  const updateEditedUser = (field, value) => {
    setEditedUser(prevUser => ({
      ...prevUser,
      [field]: value
    }))
  }

  const saveEditing = async () => {
    setIsSaving(true)
    const result = await createUser(editedUser, setUser, user._id)
    setIsSaving(false)

    if (result.success) {
      onCancel()
      return
    }

    alert(result.message)
  }

  return (
    <div className='edit-fields'>
      <label>
        Name
        <input
          type="text"
          value={editedUser.name}
          onChange={(event) => updateEditedUser('name', event.target.value)}
        />
      </label>
      <label>
        CPF
        <input
          type="text"
          inputMode="numeric"
          maxLength="14"
          value={editedUser.cpf}
          onChange={(event) => updateEditedUser('cpf', formatCPF(event.target.value))}
        />
      </label>
      <label>
        Age
        <input
          type="text"
          inputMode="numeric"
          value={editedUser.age}
          onChange={(event) => updateEditedUser('age', event.target.value)}
        />
      </label>
      <label>
        Email
        <input
          type="email"
          value={editedUser.email}
          onChange={(event) => updateEditedUser('email', event.target.value)}
        />
      </label>

      <div className='edit-actions'>
        <button className="save" type="button" onClick={saveEditing} disabled={isSaving}>
          {isSaving ? 'Saving...' : 'Save'}
        </button>
        <button className="cancel" type="button" onClick={onCancel} disabled={isSaving}>
          Cancel
        </button>
      </div>
    </div>
  )
}

export default EditUser
