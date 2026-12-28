// Return a boolean indicating whether the name contains invalid characters (anything other than letters and spaces)
export const regexName = (name) => {

    for (let i = 0; i < name.length; i++) {
        const charCode = name.charCodeAt(i);
        if (!Is_Letter(name[i]) && charCode !== 32) {
            return true;
        }
    }
    return false;
}

// Return a boolean indicating whether the CPF does not contain exactly 11 digits
export const regexCPF = (cpf) => {
    return cpf.replace(/\D/g, '').length !== 11;
};

const Is_Letter = (char) => {
    const charCode = char.charCodeAt(0);
    return (charCode >= 65 && charCode <= 90) || (charCode >= 97 && charCode <= 122);
};

// Return a boolean indicating whether the email is like "user@domain.br || user@domain.com.br"
export const regexEmail = (email) => {

    for (let i = 0; i < email.length; i++) {
        const charCode = email.charCodeAt(i);
        if (charCode === 64) {
            for (let j = i + 1; j < email.length; j++) {
                const charCodeAfterAt = email.charCodeAt(j);
                if (charCodeAfterAt === 46) { // com.br || .br
                    let domain = email.substring(j + 1);
                    if (domain.length == 2) { // .br
                        if (Is_Letter(domain[0]) && Is_Letter(domain[1]))
                            return false;
                    }
                    else { // com.br
                        if (Is_Letter(domain[0]) &&
                            Is_Letter(domain[1]) &&
                            Is_Letter(domain[2]))
                            if (domain[3] === 46) // .br
                                if (Is_Letter(domain[4]) && Is_Letter(domain[5]) && domain.length === 6)
                                    return false;
                    }
                }
            }
        }
    }
    return true;
};

export const formatCPF = (value) => {
    const digits = String(value ?? '').replace(/\D/g, '').slice(0, 11)

    return digits
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d{1,2})$/, '$1-$2')
}

export const handleCPFInput = (event) => {
    event.currentTarget.value = formatCPF(event.currentTarget.value)
}

export const validateUserData = ({ name, cpf, age, email }) => {
    
    if (!name.trim() || regexName(name)) {
        return 'Please enter a valid name.'
    }

    if (regexCPF(cpf)) {
        return 'Please enter a valid CPF.'
    }

    const parsedAge = Number(age)
    if (!Number.isInteger(parsedAge) || parsedAge <= 0 || parsedAge > 120) {
        return 'Please enter a valid age.'
    }

    if (regexEmail(email)) {
        return 'Please enter a valid email.'
    }

    return null
}