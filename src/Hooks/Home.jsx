export function handleSubmit(nome, idade, email, user, setUser) {
  const nomeValue = nome.current.value
  const idadeValue = idade.current.value
  const emailValue = email.current.value

  if (!nomeValue || !idadeValue || !emailValue) {
    alert('Preencha todos os campos')
    return
  }

  const newUser = {
    id: user.length ? Math.max(...user.map(item => item.id)) + 1 : 1,
    nome: nomeValue,
    idade: idadeValue,
    email: emailValue
  }

  setUser([...user, newUser])

  nome.current.value = ''
  idade.current.value = ''
  email.current.value = ''

  alert('Usuário cadastrado com sucesso!')
}

export function deleteUser(id, setUser) {
  setUser(Users_atuais => Users_atuais.filter(user => user.id !== id))
}