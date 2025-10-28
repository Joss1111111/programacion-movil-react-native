import { useAuthContect } from "../context/AuthContext"

const Login = () => {
    const {saludo} = useAuthContect();
    return (
        <>
            <h3>Login</h3>
            <span>Hola mundo</span>
            <p>{saludo}</p>
        </>
    )
}
export default Login
