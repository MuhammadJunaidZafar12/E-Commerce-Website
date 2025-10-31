import { useState, useEffect} from "react";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../../features/authSlice";
import { StyledForm } from "./StyledForm";
import { useNavigate } from "react-router-dom";

const Register = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate()
    const auth = useSelector((state) => state.auth);

    useEffect(() => {
      if(auth._id){
        navigate("/cart")
      }
    
    }, [auth._id, navigate])
    
    const [user, setUser] = useState({
        name: "",
        email: "",
        password: "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(registerUser(user));
    };

    return (
        <>
            <StyledForm onSubmit={handleSubmit}>
                <h2>Register</h2>

                {/* Error message */}
                {auth.registerStatus === "rejected" && (
                    <p>{auth.registerError}</p>
                )}
                {/* Name */}
                <input
                    type="text"
                    placeholder="Full Name"
                    onChange={(e) => setUser({ ...user, name: e.target.value })}
                />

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
                    disabled={auth.registerStatus === "pending"}
                >
                    {auth.registerStatus === "pending" ? "Submitting..." : "Register"}
                </button>
            </StyledForm>
        </>
    );
};

export default Register;
