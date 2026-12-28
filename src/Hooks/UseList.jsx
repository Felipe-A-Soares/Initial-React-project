import { useState } from 'react'
import Trash from '../assets/trash.png'
import Edit from '../assets/edit.png'
import { formatCPF, validateUserData } from '../utils/Home'

function EditUserForm({ user, onUpdate, onCancel }) {

  const [values, setValues] = useState({
    name:  user.name,
    cpf:   formatCPF(user.cpf),
    age:   Number(user.age),
    email: user.email
  })

  function handleChange(event) {
    const { name, value } = event.currentTarget
    setValues(previousValues => ({ ...previousValues, [name]: value }))
  }

  async function handleSubmit(event) {

    event.preventDefault()
    const validationError = validateUserData(values)

    if (validationError) {
      window.alert(validationError)
      return
    }

    const success = await onUpdate(user._id, {
      name:  values.name.trim(),
      cpf:   values.cpf.replace(/\D/g, ''),
      age:   Number(values.age),
      email: values.email.trim()
    })

    if (success)
      onCancel()
  }

  return (
    <form className="edit-form" onSubmit={handleSubmit}>

      <input name="name"   onChange={handleChange} value={values.name}/>
      <input name="cpf"    onChange={handleChange} value={values.cpf}/>
      <input name="age"    onChange={handleChange} value={values.age}/>
      <input name="email"  onChange={handleChange} value={values.email}/>

      <div className="edit-actions">
        <button className="save"   type="submit">Save</button>
        <button className="cancel" type="button" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  )
}

export function UseList({ users, editingId, onEdit, onDelete, onUpdate, onCancelEdit}) {

  return users.map(user => (
    <div className="Card_User" key={user._id}>
      {editingId === user._id ? (<EditUserForm user={user} onUpdate={onUpdate} onCancel={onCancelEdit} />)
     : (
        <div className="card-content">
          <p>Name:  <span>{user.name}</span></p>
          <p>CPF:   <span>{formatCPF(user.cpf)}</span></p>
          <p>Age:   <span>{user.age}</span></p>
          <p>Email: <span>{user.email}</span></p>

          <div className="card-actions">
            <button className="edit" type="button" onClick={() => onEdit(user._id)} >
              <img src={Edit} alt="Edit" />
            </button>
            <button className="delete" type= "button" onClick={() => onDelete(user._id)} >
              <img src={Trash} alt="Delete" />
            </button>
          </div>
        </div>
      )}
    </div>
  ))
}

export { UseList as UserList }
