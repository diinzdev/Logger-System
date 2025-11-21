
const Username = document.querySelector('#UserName-Login');
const Password = document.querySelector('#PassWord-Login');
const Checkbox = document.querySelector('#Checkbox');
const Button = document.querySelector('#Button-Login');

Button.addEventListener('click', (event) => {

	event.preventDefault();

	const UsernameValue = Username.value;
	const PasswordValue = Password.value;

	if (UsernameValue === '' || PasswordValue === '') {
		alert('Fill in all fields!');
		return;
	}
	
	const UsernameSession = sessionStorage.getItem('Username');
	const PasswordSession = sessionStorage.getItem('Password');

	if (UsernameValue !== UsernameSession || PasswordValue !== PasswordSession) {
		alert('Incorrect username of password');
		return;
	}

	alert('Access Released!');
})

Checkbox.addEventListener('change', () => {

	const type = Password.getAttribute('type');

	if (type === 'password') {
		Password.setAttribute('type', 'text');
		return;
	}

	Password.setAttribute('type', 'password');

});