const obj = {}
console.log(obj);
console.log(typeof obj);

const user = {
    email: 'pedro@gmail.com',
    age: 30,
    name: {
        first: 'Pedro',
        last: 'Almeida',
    },
    city: 'São Paulo',
    country: 'Brazil',
    is_admin: true,
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
    address: {
        street: '123 Main St',
        city: 'São Paulo',
        state: 'SP',
        postal_code: '12345-6789'
    },
    message: () => {
        console.log("Oi Pedro")
    }
}
console.log(user.message());