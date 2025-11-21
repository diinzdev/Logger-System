# Logger System
- A basic log system that includes recovery, login, and registration.

---

# Page preview.

### > Home Page - preview.

![texto alternativo](/Page-preview/Home-Logger-System.png)

- html Home .
```html
    <!doctype html>
<html lang="pt-br">
	<head>
		
		<meta 
		charset="utf-8"/>
		<meta 
		name="viewport" 
		content="width=device-width, initial-scale=1.0"
		/>
		<link 
		rel="stylesheet" 
		href="src/Styles/global.css"
		/>
		
		<title> Start | Logger System</title>

</head>
	<body>
		<h1>Logger System</h1>
		<h2>System for user registration and login</h2>
		<button id="Start">Start</button>
		<script src="src/scripts/start.js"></script>
	</body>
</html>
```


---
### > Login Page - preview.

![texto alternativo](/Page-preview/Login-Logger-System.png)

- html Login .

```html
<!DOCTYPE html>
<html lang="en">
<head>
		<meta 
		charset="UTF-8"
		/>
		<meta 
		name="viewport" 
		content="width=device-width, initial-scale=1.0"
		/>
		<link 
		rel="stylesheet" 
		href="/src/Styles/global.css"
		/>
		<link 
		rel="stylesheet" 
		href="/src/Styles/form.css" 
		/>

		<title> Login | Logger System </title>

</head>
	<body>
		<form>
			<h1>Login</h1>
				<div class="InputsDiv">
					<div class="InputsDivI">
						<label class="InputLabel" for="UserName-Login"> UserName :</label>
						<input
						class="InputCustonClass" 
						id="UserName-Login" 
						type="text"
						placeholder="USerName"	
						/>
					</div>
					<div class="InputsDivI">
						<label class="InputLabel" for="PassWord-Login"> password : </label>
						<input 
						class="InputCustonClass" 
						id="PassWord-Login" 
						type="password" 
						placeholder="password" 
						/>
					</div>
					<div class="show">
						<input 
						id="Checkbox"
						type="checkbox"  
						/>
						<label id="CheckboxLabel" for="Checkbox-Login"> Show password</label>
					</div>
						<button id="Button-Login">Login</button>
					<div class="Recovery">
						<small> forgot you password? Recover <a href="recovery.html">Here</a>.</small>
						<small> Dont't have an account? Register <a href="register.html">Here</a>.</small>
					</div>
				</div>
		</form>
		<script src="/src/scripts/login.js"></script>
	
	</body>
</html>
```
---
### > Register Page - preview.

![texto alternativo](/Page-preview/Register-Logger-System.png)

- html Register.

```html
<!DOCTYPE html>
<html lang="en">

<head>
	<meta charset="UTF-8" />
	<meta name="viewport" content="width=device-width, initial-scale=1.0" />
	<link rel="stylesheet" href="/src/Styles/global.css" />
	<link rel="stylesheet" href="/src/Styles/form.css" />

	<title> Register | Logger System </title>

</head>

<body>
	<form>
		<h1>Register</h1>
		<div class="InputsDiv">
			<div class="InputsDivI">
				<label class="InputLabel" for="Name-Register"> Name :</label>
				<input class="InputCustonClass" id="Name-Register" type="text" placeholder="Name" />
			</div>
			<div class="InputsDivI">
				<label class="InputLabel" for="UserName-Register"> UserName :</label>
				<input class="InputCustonClass" id="UserName-Register" type="text" placeholder="USerName" />
			</div>
			<div class="InputsDivI">
				<label class="InputLabel" for="PassWord-Register"> password : </label>
				<input class="InputCustonClass" id="PassWord-Register" type="password" placeholder="password" />
			</div>
			<div class="show">
				<input id="Checkbox-Register" type="checkbox" />
				<label id="CheckboxLabel" for="Checkbox-Login"> Show password</label>
			</div>
			<button id="Button-Register">Register</button>
			<div class="Recovery">
				<small>do you already have an account? Login <a href="./login.html">here</a>.</small>
				<small> forgot you password? Recover <a href="recovery.html">Here</a>.</small>
			</div>
		</div>
	</form>
	<script src="/src/scripts/register.js"></script>

</body>

</html>
```
---
### > Recovery Page - preview.

![texto alternativo](/Page-preview/Recovery-Logger-System.png)

- html Recovery

```html
<!DOCTYPE html>
<html lang="en">

<head>
	<meta charset="UTF-8" />
	<meta name="viewport" content="width=device-width, initial-scale=1.0" />
	<link rel="stylesheet" href="/src/Styles/global.css" />
	<link rel="stylesheet" href="/src/Styles/form.css" />

	<title> Recovery | Logger System </title>

</head>

<body>
	<form>
		<h1>Recovery</h1>
		<div class="InputsDiv">
			<div class="InputsDivI">
				<label class="InputLabel" for="UserName-Recovery"> UserName :</label>
				<input class="InputCustonClass" id="UserName-Recovery" type="text" placeholder="USerName" />
			</div>
			<div class="InputsDivI">
				<label class="InputLabel" for="New-PassWord-Recovery"> password : </label>
				<input class="InputCustonClass" id="New-PassWord-Recovery" type="password" placeholder="new password" />
			</div>
			<div class="InputsDivI">
				<label class="InputLabel" for="New-PassWord-Recovery"> password : </label>
				<input class="InputCustonClass" id="Confirm-New-PassWord-Recovery" type="password" placeholder="confirm new password" />
			</div>
			<div class="show">
				<input id="Checkbox-Recovery" type="checkbox" />
				<label id="CheckboxLabel" for="Checkbox-Recovery"> Show password</label>
			</div>
			<button  id="Button-Recovery">Recovery</button>
			<div class="Recovery">
				<small> Dont't have an account? Register <a href="register.html">Here</a>.</small>
			</div>
		</div>
	</form>
	<script src="/src/scripts/recovery.js"></script>

</body>

</html>
```


## > I have doubts:
 - 1 I'm having a lot of trouble with this HTML, and I'd like some ideas on how to make it more organized so I can implement new technologies.
---

 ###### I'm a newbie at programming and I don't know much yet about what I can write here.
