import generatePassword from "./generators";

const generatedPassword = document.querySelector('.password');
const amountCharacters = document.querySelector('.amount-characters');
const checkUpper = document.querySelector('.check-upper');
const checkLower = document.querySelector('.check-lower');
const checkNumbers = document.querySelector('.check-numbers');
const checkSymbols = document.querySelector('.check-symbols');

const btnGenerate = document.querySelector('.btn-generate');
const btnCopy = document.querySelector('.btn-copy');

export default () => {
    btnGenerate.addEventListener('click', () => {
        generatedPassword.textContent = generate();
        btnCopy.textContent = 'Copy password';
    });

    btnCopy.addEventListener('click', async () => {
        const password = generatedPassword.textContent;

        if (!password || password === 'Select the options') {
            return;
        }

        try {
            await navigator.clipboard.writeText(password);
            btnCopy.textContent = 'Copied!';
        } catch (error) {
            btnCopy.textContent = 'Copy failed!';
            console.error('Error copying password:', error);
        }
    });
};

function generate() {
    const password = generatePassword(
        amountCharacters.value,
        checkUpper.checked,
        checkLower.checked,
        checkNumbers.checked,
        checkSymbols.checked
    );

    return password;
}
