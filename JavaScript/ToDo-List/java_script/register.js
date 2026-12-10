function register() {
    let name = document.getElementById('register-name').value.trim();
    let email = document.getElementById('register-email').value.trim();
    let password = document.getElementById('register-password').value.trim();
  
    if (!name || !email || !password) {
      alert("Please fill all fields!");
      return;
    }
  
    let users = JSON.parse(localStorage.getItem('users')) || [];
    let userExists = users.find(u => u.email === email);
  
    if (userExists) {
      alert('Email already exists! Please login.');
      window.location.href = "../index.html";
    } else {
      users.push({ name, email, password });
      localStorage.setItem('users', JSON.stringify(users));
      alert('Registration successful! Please login.');
      window.location.href = "../index.html";
    }
  }
  
  window.onload = function() {
    let currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser) {
      window.location.href = "home.html";
    }
  }  