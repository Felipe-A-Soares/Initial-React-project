import { useState, useRef } from 'react'
import './styles.css'
import Trash from '../../assets/trash.png'
import usuarios from './mook.json'
import { handleSubmit, deleteUser} from '../../Hooks/Home'
  
function Home() {

  const inputNome  = useRef()
  const inputIdade = useRef()
  const inputEmail = useRef()

  const [user, setUser] = useState(usuarios)

  return (
  <div className='container'>
    <form>
      <h1>Cadastro de Usuário</h1>
      <input placeholder="Nome"   type="text" ref={inputNome} />
      <input placeholder="Idade"  type="text" ref={inputIdade} />
      <input placeholder="E-mail" type="email" ref={inputEmail} />

      <button type="button" onClick={() => handleSubmit(inputNome, inputIdade, inputEmail, user, setUser)}>Cadastrar</button>
    </form>

    {user.map(user => (
      <div className='Card_User' key={user.id}>
        <div>
          <p>Nome:  <span>{user.nome}</span></p>
          <p>Idade: <span>{user.idade}</span></p>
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