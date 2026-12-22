import { useState, useRef, useEffect } from 'react'
import './styles.css'
import Trash from '../../assets/trash.png'
import Edit from '../../assets/edit.png'
import { getUsers, createUser, deleteUser, handleCPFInput, formatCPF } from '../../Hooks/Home'
import EditUser from './edit'
  
function Home() {

  const [user, setUser] = useState([])
  const [editingId, setEditingId] = useState([])
  const InputName       = useRef()
  const InputCPF        = useRef()
  const InputAge        = useRef()
  const InputEmail      = useRef()

  useEffect(() => {
    getUsers(setUser)
  }, [])

  const handleCreateUser = async () => {
    const result = await createUser({
      name: InputName.current.value,
      cpf: InputCPF.current.value,
      age: InputAge.current.value,
      email: InputEmail.current.value
    }, setUser)

    if (!result.success) {
      alert(result.message)
      return
    }

    InputName.current.value = ''
    InputCPF.current.value = ''
    InputAge.current.value = ''
    InputEmail.current.value = ''
  }

  const cancelEditing = () => {
    setEditingId(null)
  }

  return (
  <div className='container'>
    <form>
      <h1>User registration</h1>
      <input placeholder="Name"   type="text" ref={InputName} />
      <input placeholder="CPF"    type="text" inputMode='numeric' ref={InputCPF} maxLength="14" onInput={handleCPFInput} />
      <input placeholder="Age"    type="text" inputMode="numeric" ref={InputAge} />
      <input placeholder="Email"  type="email" ref={InputEmail} />

      <button type="button" onClick={handleCreateUser}> Sign Up</button>
    </form>

    {user.map(user => (
      <div className='Card_User' key={user._id}>
        <div>
          {editingId === user._id ? (
            <EditUser user={user} setUser={setUser} onCancel={cancelEditing} />
          ) : (
            <>
              <p>Name:  <span>{user.name}</span></p>
              <p>CPF:   <span>{formatCPF(user.cpf)}</span></p>
              <p>Age:   <span>{user.age}</span></p>
              <p>Email: <span>{user.email}</span></p>

              <div className='buttons'>
                <button className="edit" type="button" onClick={() => setEditingId(user._id)}>
                  <img src={Edit} alt="Edit" />
                </button>
                <button className="delete" type="button" onClick={() => deleteUser(user._id, setUser)}>
                  <img src={Trash} alt="Delete" />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    ))}
  </div>
  )
}

export default Home