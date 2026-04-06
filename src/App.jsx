import { useState } from "react";
import "./App.css";
import Forminput from "./components/Forminput";

const App = () => {
  const [values, setValues] = useState({
    username: "",
    email: "",
    birthdate: "",
    password: "",  
    confirmpassword: "",
    
  });

  const inputs = [
    {
      id: 1,
      name: "username",
      type: "text",
      placeholder: "Enter your username",
      errorMessage:
        "Username should be 3-16 characters and shouldn't include any special character!",
      label: "Username",
      pattern: "^[A-Za-z0-9]{3,16}$",
      required: true,
     
 },
    {
      id: 2,
      name: "email",
      type: "email",
      placeholder: "Enter your email",
      errorMessage: "Please enter a valid email!",
      label: "Email",
      required: true,
      
    },
    {
      id: 3,
      name: "birthdate",
      type: "date",
      placeholder: "Enter your birthdate",
      label: "Birthdate",
      required: true,
      
    },
    
    {
      id: 4,
      name: "password", 
      type: "password",
      placeholder: "Enter your password",
      errorMessage:
        "Password should be 8-20 characters and include at least 1 letter, 1 number and 1 special character!",
      label: "Password",
      required: true,
      
    },
    {
      id: 5,
      name: "confirmpassword",
      type: "password",
      placeholder: "Confirm your password",
      errorMessage: "Passwords don't match!",
      label: "Confirm Password",
      pattern: values.password,
      required: true,
      
    },

  ];

    const handleSubmit = (e) => {
      e.preventDefault();
    };

    const onChange = (e) => {
      setValues({ ...values, [e.target.name]: e.target.value });
    };
  return (
    <div className="App">
      <form onSubmit={handleSubmit}>
        <h1>Registration Form</h1> 
        {inputs.map((input) => (
          <Forminput key={input.id}
           {...input} value={values[input.name]}
            onChange={onChange} />
        ))}
        

          <button>Submit</button> 
      </form>
    </div>
  );
};

export default App;