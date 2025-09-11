
import { Link, NavLink } from "react-router-dom";

function Login() {
    return (
        <div className=""> 
            <div>
                <h1>Login</h1>
                <form action="">
                    <div>
                        <input type="email" name="" id="" />
                        <label htmlFor="">Your Email</label>
                    </div>
                    <div>
                        <input type="password" name="" id="" />
                        <label htmlFor="">Your Password</label>
                    </div>
                    <div>
                        <div>
                            <input type="checkbox" name="" id="" />
                            <label htmlFor="">Remember Me</label>
                        </div>
                        <span>Forgot Password</span>
                    </div>
                    <button type="submit">Login</button>
                    <div>
                        <span>Don't have an account? <Link to="/Register">Register</Link></span>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Login