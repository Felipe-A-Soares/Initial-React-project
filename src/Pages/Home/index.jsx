import { useState, useRef, useEffect } from 'react'
import './styles.css'
import Trash from '../../assets/trash.png'
import Edit from '../../assets/edit.png'
import Clip from '../../assets/clip.png'
import { getUsers, createUser, deleteUser, handleCPFInput, formatCPF, usePicturePreview } from '../../Hooks/Home'
  
function Home() {

  const [user, setUser] = useState([])
  const {
    picturePreview,
    PictureInput,
    handlePictureChange,
    handlePictureClick
  } = usePicturePreview()
  const InputName       = useRef()
  const InputCPF        = useRef()
  const InputAge        = useRef()
  const InputEmail      = useRef()

  useEffect(() => {
    getUsers(setUser)
  }, [])  

  return (
  <div className='container'>
    <form>
      <h1>User registration</h1>
      <input placeholder="Name"   type="text" ref={InputName} />
      <input placeholder="CPF"    type="text" inputMode='numeric' ref={InputCPF} maxLength="14" onInput={handleCPFInput} />
      <input placeholder="Age"    type="text" inputMode="numeric" ref={InputAge} />
      <input placeholder="Email"  type="email" ref={InputEmail} />

      <div className='buttons'>
        <button className="upload-picture" type="button" aria-label="Upload picture" title="Upload picture" onClick={handlePictureClick}>
          <img
            className={picturePreview ? 'picture-preview' : 'clip-fallback'}
            src={picturePreview || Clip}
            alt=""
          />
        </button>
        <input type="file" accept="image/*" ref={PictureInput} onChange={handlePictureChange} hidden />

        <button className="submit-button" type="button" onClick={() => createUser(InputName, InputCPF, InputAge, InputEmail, setUser)}> Sign Up</button>
      </div>
    </form>

    {user.map(user => (
      <div className='Card_User' key={user._id}>
        <div>
          <p>Name:  <span>{user.name}</span></p>
          <p>CPF:   <span>{formatCPF(user.cpf)}</span></p>
          <p>Age:   <span>{user.age}</span></p>
          <p>Email: <span>{user.email}</span></p>

          <div className='buttons'>
            <button className="edit" type="button">
              <img src={Edit} alt="Edit" />
            </button>
            <button className="delete" type="button" onClick={() => deleteUser(user._id, setUser)}>
              <img src={Trash} alt="Delete" />
            </button>
          </div>
        </div>
      </div>
    ))}
  </div>
  )
}

export default Home