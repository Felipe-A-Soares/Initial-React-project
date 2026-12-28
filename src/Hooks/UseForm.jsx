import { useEffect, useRef, useState } from 'react'
import Clip from '../assets/clip.png'
import { handleCPFInput, validateUserData } from '../utils/Home'

function usePicturePreview() {

  const [picturePreview, setPicturePreview] = useState('')
  const pictureInput = useRef()

  useEffect(() => {
    return () => {
      if (picturePreview) {
        URL.revokeObjectURL(picturePreview)
      }
    }
  }, [picturePreview])

  function handlePictureChange(event) {
    const file = event.currentTarget.files?.[0]
    setPicturePreview(file ? URL.createObjectURL(file) : '')
  }

  function handlePictureClick() {
    if (picturePreview) {
      if (window.confirm('Remove the selected picture?')) {
        setPicturePreview('')
        pictureInput.current.value = ''
      }
      return
    }

    pictureInput.current.click()
  }

  function clearPicture() {
    setPicturePreview('')
    pictureInput.current.value = ''
  }

  return { picturePreview, pictureInput, handlePictureChange, handlePictureClick, clearPicture}
}

export function UseForm({ onSubmit }) {

  const inputName = useRef()
  const inputCPF = useRef()
  const inputAge = useRef()
  const inputEmail = useRef()
  const { picturePreview, pictureInput, handlePictureChange, handlePictureClick, clearPicture} = usePicturePreview()

  async function handleSubmit(event) {

    event.preventDefault()

    const userData = {
      name:  inputName.current.value.trim(),
      cpf:   inputCPF.current.value.replace(/\D/g, ''),
      age:   Number(inputAge.current.value),
      email: inputEmail.current.value.trim()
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
      clearPicture()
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

        <button className="upload-picture" type="button" aria-label="Upload picture" title="Upload picture" onClick={handlePictureClick}>
          <img className={picturePreview ? 'picture-preview' : 'clip-fallback'} src={picturePreview || Clip} alt="" />
        </button>
        <input type="file" accept="image/*" ref={pictureInput} name="picture" onChange={handlePictureChange} hidden />
        <button className="submit-button" type="submit">
          Sign Up
        </button>
      </div>
    </form>
  )
}

export { UseForm as UserForm }
