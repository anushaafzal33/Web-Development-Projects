function login() {
    let email = document.getElementById('login-email').value.trim();
    let password = document.getElementById('login-password').value.trim();
  
    if (!email || !password) {
      alert("Please fill all fields!");
      return;
    }
  
    let users = JSON.parse(localStorage.getItem('users')) || [];
    let user = users.find(u => u.email === email && u.password === password);
  
    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
      window.location.href = "html_files/home.html";
    } else {
      alert('Invalid email or password!');
    }
  }
  
  window.onload = function() {
    let currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser) {
      window.location.href = "html_files/home.html";
    }
  }  