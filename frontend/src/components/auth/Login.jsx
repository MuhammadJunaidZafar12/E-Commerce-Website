import { useState, useEffect} from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../../features/authSlice";
import { StyledForm } from "./StyledForm";
import { useNavigate } from "react-router-dom";

const Login = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate()
    const auth = useSelector((state) => state.auth);

    useEffect(() => {
      if(auth._id){
        navigate("/cart")
      }
    
    }, [auth._id, navigate])
    
    const [user, setUser] = useState({
        email: "",
        password: "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(loginUser(user));
    };

    return (
        <>
            <StyledForm onSubmit={handleSubmit}>
                <h2>Login</h2>

                {/* Error message */}
                {auth.loginStatus === "rejected" && (
                    <p>{auth.loginError}</p>
                )}
                
                {/* Email */}
                <input
                    type="email"
                    placeholder="Email"
                    onChange={(e) => setUser({ ...user, email: e.target.value })}
                />

                {/* Password */}
                <input
                    type="password"
                    placeholder="Password"
                    onChange={(e) => setUser({ ...user, password: e.target.value })}
                />

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={auth.loginStatus === "pending"}
                >
                    {auth.registerStatus === "pending" ? "Submitting..." : "Login"}
                </button>
            </StyledForm>
        </>
    );
};

export default Login;
