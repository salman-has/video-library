import axios from "axios";
import { useFormik } from "formik";
import { Link, useNavigate } from "react-router-dom";
import { useCookies } from "react-cookie";
import { useEffect } from "react";


export function AdminLogin(){

    const [cookies, setCookie, removeCookie] = useCookies(['admin_id']);

    let navigate = useNavigate();
    const formik = useFormik({
        initialValues: {
            admin_id : '',
            password: ''
        },
        onSubmit : (admin)=>{
              axios.get('https://video-library-4ine.onrender.com/admin')
              .then(response=>{
                   var adminuser = response.data.find(item=> item.admin_id===admin.admin_id);
                   if(adminuser){
                        if(adminuser.password===admin.password){
                            setCookie('admin_id', adminuser.admin_id, {expires:new Date('2025-08-27')} );
                            navigate('/admin-dashboard');
                        }
                        else {
                             alert('Invalid Password');
                        }
                   } else {
                      alert('Invalid Admin ID');
                   }
              })
        }
    })

    useEffect(()=>{
         if(cookies['admin_id']){
             navigate('/admin-dashboard');
         }
    },[])

    return(
       <div className="row">
        <div className="bg-light p-3 container col-12 col-md-6">
            <h2 className=" text-center mb-4">Admin Login</h2>
            <form className="container row g-3 p-4 rounded shadow" onSubmit={formik.handleSubmit}>
                <div className=" col-12 col-md-12">
                    <label className="form-label">Admin Id</label>
                    <input type="text" name="admin_id" onChange={formik.handleChange} className="form-control" />
                </div>
                <div className="col-12 col-md-12">
                    <label className="form-label">Password</label>
                    <input type="password" name="password" onChange={formik.handleChange} className="form-control"/>
                </div>
                <div className="col-12 col-md-6 text-center">
                    <button type="submit" className="btn btn-warning mx-2">Login</button>
                    <Link to="/" className="btn btn-danger"> Cancel </Link>
                </div>
            </form>
        </div>
        <div className="col-12 col-md-6 text-center text-white">clumn2</div>
        </div>
        
    )
}