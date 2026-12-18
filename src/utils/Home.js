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

const Is_Letter = (char) => {
    const charCode = char.charCodeAt(0);
    return (charCode >= 65 && charCode <= 90) || (charCode >= 97 && charCode <= 122);
};