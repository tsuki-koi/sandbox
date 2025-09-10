// === Переход между входом и регистрацией ===
let signupBtn = document.getElementById('signup-btn');
let loginBtn = document.getElementById('login-btn');
let signupForm = document.querySelector('.sign-up');
let loginForm = document.querySelector('.login');

signupBtn.onclick = () => {
    loginForm.style.display = 'none';
    signupForm.style.display = 'flex';
}

loginBtn.onclick = () => {
    loginForm.style.display = 'flex';
    signupForm.style.display = 'none';
}


// === Глаз на поле для ввода пароля ===
let eyes = document.querySelectorAll('.password-con');
// sozdat' spisok iz qlaz (3 wtuki)
// k kajdomu propisat mouse events
// input type izmenit (password/text)
// вряд ли сработает
// s classname ne rabotaet, tolko queryselector

eyes.forEach( (eye) => {
    let eyeOpen = eye.querySelector('.open');
    let eyeClosed = eye.querySelector('.closed');
    let input = eye.querySelector('input');

    eyeClosed.onmousedown = () => {
        eyeClosed.style.display = 'none';
        eyeOpen.style.display = 'block';
        input.setAttribute('type', 'text');
        // getattribute = '...' ne rabotaet
    }   
    eyeOpen.onmouseup = () => {
        eyeClosed.style.display = 'block';
        eyeOpen.style.display = 'none';
        input.setAttribute('type', 'password');
    }
});


// === Тема ===
let theme = document.getElementById('theme');

theme.onclick = () => {
    let page = document.querySelector('body');
    let sun = document.querySelector('.fa-sun');
    let moon = document.querySelector('.fa-moon');
    page.classList.toggle('dark');

    if (page.classList.contains('dark')) {
        moon.style.display = 'none';
        sun.style.display = 'block';
    }else{
        moon.style.display = 'block';
        sun.style.display = 'none';
    }
}

//onchange='func()'

//form.onsubmit
//preventDefault