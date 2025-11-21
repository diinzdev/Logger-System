

	const Username = document.querySelector('#UserName-Recovery');
  const NewPassword = document.querySelector('#New-PassWord-Recovery');
	const ConfirmNewPassword = document.querySelector('#Confirm-New-PassWord-Recovery');
	const Checkbox = document.querySelector('#Checkbox-Recovery');
  const Button = document.querySelector('#Button-Recovery');
	
Button.addEventListener('click', (Event) => {
	
	Event.preventDefault();

	const UsernameValue = Username.value;
	const NewPasswordValue = NewPassword.value;
	const ConfirmNewPassword = ConfirmNewPassword.value;

	if (UsernameValue === '' || NewPasswordValue === '' || ConfirmNewPassword === '') {
		alert('Fill in all fields!');
		return;
	}

	if (NewPasswordValue !== sessionStorage.getItem('username')) {
		alert('User not found!');
		return;
	} 

	if (NewPasswordValue !== ConfirmNewPassword) {
		alert('Mismatched Passwords!');
		return;
	}
	
	sessionStorage.setItem('Password', NewPasswordValue);

	window.location.href = './login.html';

});

Checkbox.addEventListener('change', () => {
	
	const type = NewPassword.getAttribute('type');

	if (type === 'password') {
		NewPassword.setAttribute('type', 'text');
		ConfirmNewPassword.setAttribute('type', 'text');
		return;
	}

	NewPassword.setAttribute('type', 'password');
	ConfirmNewPassword.setAttribute('type', 'password');
		
});