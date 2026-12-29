import { useRef } from 'react'
import PictureUpload from '../Components/PictureUpload'
import { handleCPFInput, validateUserData } from '../utils/Home'

export function UseForm({ onSubmit }) {

  const inputName = useRef()
  const inputCPF = useRef()
  const inputAge = useRef()
  const inputEmail = useRef()
  const pictureUpload = useRef()

  async function handleSubmit(event) {

    event.preventDefault()

    let profileImage

    try {
      profileImage = await pictureUpload.current?.getProfileImage()
    } catch (error) {
      window.alert(error.message)
      return
    }

    const userData = {
      name:  inputName.current.value.trim(),
      cpf:   inputCPF.current.value.replace(/\D/g, ''),
      age:   Number(inputAge.current.value),
      email: inputEmail.current.value.trim(),
      profileImage
    }

    const validationError = validateUserData({ ...userData, cpf: inputCPF.current.value })

    if (validationError) {
      window.alert(validationError)
      return
    }

    const success = await onSubmit(userData)
    if (success) {
      inputName.current.value  = ''
      inputCPF.current.value   = ''
      inputAge.current.value   = ''
      inputEmail.current.value = ''
      pictureUpload.current?.clear()
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>User registration</h1>
      <input placeholder="Name"  type="text"  ref={inputName} />
      <input placeholder="CPF"   type="text"  ref={inputCPF} inputMode="numeric" maxLength="14" onInput={handleCPFInput}/>
      <input placeholder="Age"   type="text"  ref={inputAge} inputMode="numeric" />
      <input placeholder="Email" type="email" ref={inputEmail} />

      <div className="buttons">

        <PictureUpload ref={pictureUpload} />
        <button className="submit-button" type="submit">
          Sign Up
        </button>
      </div>
    </form>
  )
}

export { UseForm as UserForm }
