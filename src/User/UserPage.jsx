import React from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';


//User Home Page
export default function UserHomePage(){
 return <div>Welcome to User HomePage 
  <br></br>
  Dashboard with several children routes
 </div> 
}

export function ValidateUser() {
    const navigate = useNavigate();
    //step 1: check if user is logged in

    async function isUserLoggedIn() {
        const isLoggedIn = localStorage.getItem('assesspeak_logged_in') // Replace with actual authentication check
    if(!isLoggedIn) {
        //route to login page
        window.location.href = '/login';
    }
    const api = "http://localhost:3000/api/user/validate";  //replace later
    //step 2: check token validity and permissions
    const token = await axios.get(api, {
        headers: {
            'Authorization': `Bearer ${JSON.parse(isLoggedIn).token}`  
        }}
        )
    }




  return (
    <div>
      <h1> User Validation Page </h1>
      <p> This page is for validating user access and permissions. </p>
    </div>
  );
}

