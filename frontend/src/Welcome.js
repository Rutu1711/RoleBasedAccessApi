import React from "react"
import {useNavigate} from "react-router-dom";

function Welcome() {
    const navigate = useNavigate();
    return(
        <div>
            <h1>Welcome to Role-Based Access Control System</h1>

            <button onClick={() => navigate("/role")}>Proceed</button>
        </div>
    );
}
export default Welcome;