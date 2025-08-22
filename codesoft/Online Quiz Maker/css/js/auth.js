// Simple localStorage-based Auth
document.getElementById('auth-form').onsubmit = function(e){
  e.preventDefault();
  const f = e.target;
  const username = f.username.value;
  const password = f.password.value;
  const action = f.action.value;
  let users = JSON.parse(localStorage.getItem('users') || '{}');
  
  if (action === 'register') {
    if (users[username]) {
      document.getElementById('auth-message').innerText = 'Username already exists!';
    } else {
      users[username] = password;
      localStorage.setItem('users', JSON.stringify(users));
      localStorage.setItem('loggedInUser', username);
      document.getElementById('auth-message').innerText = 'Registered! You are now logged in.';
      setTimeout(()=>window.location.href='index.html', 1000);
    }
  } else {
    if (users[username] && users[username] === password) {
      localStorage.setItem('loggedInUser', username);
      document.getElementById('auth-message').innerText = 'Login successful!';
      setTimeout(()=>window.location.href='index.html', 1000);
    } else {
      document.getElementById('auth-message').innerText = 'Invalid credentials.';
    }
  }
};
