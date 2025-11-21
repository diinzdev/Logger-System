
	const Name = document.querySelector('#Name-Register');
	const Username = document.querySelector('#UserName-Register');
	const Password = document.querySelector('#PassWord-Register');
	const Checkbox = document.querySelector('#Checkbox-Register');
	const Button = document.querySelector('#Button-Register');

Button.addEventListener('click', (event) => {
	
	event.preventDefault();

	const NameValue = Name.value;
	const UsernameValue = Username.value;
	const PasswordValue = Password.value;

	if (NameValue === '' || UsernameValue === '' || PasswordValue === '') {
		alert('Fil in all fields!');
		return;
	}

	sessionStorage.setItem('Name', NameValue);
	sessionStorage.setItem('Username', UsernameValue);
	sessionStorage.setItem('Password', PasswordValue);

	alert('Registration Successful!');

	window.location.href = './login.html';

});

Checkbox.addEventListener('change', () => {

	const type = Password.getAttribute('type');

	if (type === 'password') {
		Password.setAttribute('type', 'text');
		return;
	}

	Password.setAttribute('type', 'password');

});