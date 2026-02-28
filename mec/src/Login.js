import React from 'react';
import './Login.css'
const Login= () => {

    return(
        <>
        <center>
        <div className='Login'>
        <h2>USE YOUR EMAIL ID TO LOGIN </h2>
        <p>we are a technology-driven company specializing in modern digital solutions.</p>
        <p>Our mission is to create smart,secure,and user-friendly systems that helps </p>
        <p>businesses grow in the digital World </p>
        <form>
            <div className='form-control'>
            <div>😊<input type="Name"placeholder="Enter your Name"className="bd"/></div><br/>
            <div>🎂<input type="Date of Birth"placeholder="Enter your DOB"className="bd2"/></div><br/>
            <div>📞<input type="mobile number"placeholder="Enter your mobile number"className="bd3"/></div><br/>
            <div>✉️<input type="email"placeholder="Enter your email"className="bd4"/></div><br/>
            <div>🔒<input type="password"placeholder="forgot password"className="bd5"/></div><br/>
            <a href="#" className='forgot'>Forgot password?</a>
            <div>
            <button type="submit">Login</button></div>
            </div>
        </form>
        </div></center>
        </>
    )
}
export default Login