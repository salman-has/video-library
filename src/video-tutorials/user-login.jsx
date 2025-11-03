import axios from "axios";
import { useFormik } from "formik";
import { Link, useNavigate } from "react-router-dom";
import { Button, TextField } from "@mui/material";

export function UserLogin(){

    const navigate = useNavigate();
    const formik = useFormik({
        initialValues: {
            user_id: '',
            password: ''
        },
        onSubmit: (user)=>{
             axios.get('https://video-library-4ine.onrender.com/users')
             .then(response=>{
                  var result = response.data.find(item=> item.user_id===user.user_id);
                  if(result){
                      if(user.password===result.password){
                          navigate('/user-dashboard');
                      } else {
                        alert('Invalid Password');
                      }
                  } else {
                      alert('Invalid User Id');
                  }
             })
        }
    })


    return(
        <div className="row container">
        <div className="container bg-light rounded rounded-shadow p-3 col-12 col-md-6">
            <h2>User Login</h2>
            <form onSubmit= {formik.handleSubmit} className="row g-3 mt-3">
                <div className="col-12">
                    <TextField onChange={formik.handleChange} name="user_id" variant="outlined" label="User Id" fullWidth />
                </div>
                 <div className="col-12">
                    <TextField onChange={formik.handleChange} name="password" type="password" variant="outlined" label="Password" fullWidth />
                </div>
                <div className="col-12">
                   <Button type="submit" onClick={formik.handleSubmit} variant="contained" color="warning" fullWidth > Login </Button>
                </div>
            </form>
            <Link to="/user-register" className="btn btn-link">New User Register</Link>
        </div>
        <div className="col-12 col-md-6">
            {/* <h1 className="text-white">Instruction to user </h1> */}
        </div>
        </div>
    )
}