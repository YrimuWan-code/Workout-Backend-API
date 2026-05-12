const form= document.getElementById('login');
const x = document.getElementById('x');
const password= document.getElementById('password');



form.addEventListener('submit', async function (e){
    e.preventDefault();
    email.value;
    const password = document.getElementById('password').value;
    console.log(email,password)
    try {
        const r= await fetch('https://jsonplaceholder.typicode.com/users')

        const y= await r.json();

        const u= y.find((a) => a.email === email);

        if (u) {
            x.textContent = 'Success'
            localStorage.setItem('fi', JSON.stringify(y));
        }
            else {
                x.textContent = "Invalid email or password"
            }
    }       catch (error) {
        x.textContent= 'Something went wrong'}
})


const c= {

}
console.log(JSON.stringify(c))