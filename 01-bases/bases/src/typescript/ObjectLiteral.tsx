interface Person {
    age:number,
    legusta:string
}

const ObjectLiteral = () => {
    const person = {
        age: 'Jorge',
        legusta: 'el hobby',
        lastName: 'Marca',
        address: {
            street: 'Casa',
        }
    }
    return (
        <div>
            <h3>Objetos literales</h3>

            <pre>
                {JSON.stringify(person, null, 2)}
            </pre>
        </div>
    )
}

export default ObjectLiteral
