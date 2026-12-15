import { useState, useRef } from 'react'
import './styles.css'
import Trash from '../../assets/trash.png'
import Users from './mook.json'
import { handleSubmit, deleteUser} from '../../Hooks/Home'
  
function Home() {

  const InputName  = useRef()
  const InputAge = useRef()
  const InputEmail = useRef()

  const [user, setUser] = useState(Users)

  return (
  <div className='container'>
    <form>
      <h1>Cadastro de Usuário</h1>
      <input placeholder="Name"   type="text" ref={InputName} />
      <input placeholder="Age"  type="text" ref={InputAge} />
      <input placeholder="Email" type="email" ref={InputEmail} />

      <button type="button" onClick={() => handleSubmit(InputName, InputAge, InputEmail, user, setUser)}>Sing Up</button>
    </form>

    {user.map(user => (
      <div className='Card_User' key={user.id}>
        <div>
          <p>Name:  <span>{user.name}</span></p>
          <p>Age: <span>{user.age}</span></p>
          <p>Email: <span>{user.email}</span></p>

          <button className="delete" type="button" onClick={() => deleteUser(user.id, setUser)}>
            <img src={Trash} alt="Deletar" />
          </button>
        </div>
      </div>
    ))}
  </div>
  )
}

export default Home