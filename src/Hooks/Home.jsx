export function handleSubmit(name, age, email, user, setUser) {
  const nameValue = name.current.value
  const ageValue = age.current.value
  const emailValue = email.current.value

  if (!nameValue || !ageValue || !emailValue) {
    alert('Preencha todos os campos')
    return
  }

  const newUser = {
    id: user.length ? Math.max(...user.map(item => item.id)) + 1 : 1,
    name: nameValue,
    age: ageValue,
    email: emailValue
  }

  setUser([...user, newUser])

  InputName.current.value = ''
  InputAge.current.value = ''
  InputEmail.current.value = ''

  alert('User registered successfully!')
}

export function deleteUser(id, setUser) {
  setUser(Users_atuais => Users_atuais.filter(user => user.id !== id))
}