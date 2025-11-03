import axios from "axios";
import { useFormik } from "formik";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";


export function AddVideo(){

    const [categories, setCategories] = useState([{category_id:0, category_name:null}]);
    let navigate = useNavigate();
    const formik = useFormik({
        initialValues: {
            title: '',
            description:'',
            url:'',
            likes:0,
            views:0,
            dislikes:0,
            category_id:0,
            comments:''
        },
        onSubmit: (video) => {
            var parsedVideo = {
                title: video.title,
                description:video.description,
                url:video.url,
                likes: parseInt(video.likes),
                views: parseInt(video.views),
                dislikes:parseInt(video.dislikes),
                category_id:parseInt(video.category_id),
                comments: video.comments
            }
            axios.post('https://video-library-4ine.onrender.com/videos', parsedVideo)
            .then(()=>{
                console.log('video added');
            })
            alert('Video Added Successfully..');
            navigate('/admin-dashboard');
        }
    })

    useEffect(()=>{
        axios.get(`https://video-library-4ine.onrender.com/categories`)
        .then(response=>{
            response.data.unshift({category_id:-1, category_name:'Select Category'});
            setCategories(response.data);
        })
    },[])

    return(
        <div className="bg-light p-2 w-100">
            <h2>Add Video</h2>
            <form onSubmit={formik.handleSubmit} className="row g-3 justify-content-center rounded shadow">
                   <div className="col-12 col-md-6">
                     <label className="form-label">Title</label>
                     <input onChange={formik.handleChange} type="text" name="title" className="form-control" />
                   </div>
                   
                    <div className="col-12 col-md-6">
                     <label className="form-label">Description</label>
                     <input onChange={formik.handleChange} type="text" name="description" className="form-control" />
                   </div>

                    <div className="col-12 col-md-6">
                     <label className="form-label">Url</label>
                     <input onChange={formik.handleChange} type="text" name="url" className="form-control" />
                   </div>
                   
                    <div className="col-12 col-md-6">
                     <label className="form-label">View</label>
                     <input onChange={formik.handleChange} type="text" name="view" className="form-control" />
                   </div>
                   
                    <div className="col-12 col-md-6">
                     <label className="form-label">Likes</label>
                     <input onChange={formik.handleChange} type="text" name="likes" className="form-control" />
                   </div>
                   
                    <div className="col-12 col-md-6">
                     <label className="form-label">Dislikes</label>
                     <input onChange={formik.handleChange} type="text" name="Dislikes" className="form-control" />
                   </div>

                    <div className="col-12 col-md-6">
                        <label className="form-label">Category</label>
                    
                        <select name="category_id" onChange={formik.handleChange} className="form-select">
                          {
                            categories.map(category=>
                                <option key={category.category_id} value={category.category_id}>
                                    {category.category_name}
                                </option>
                            )
                          }
                        </select>
                    </div>
                    
                   <div className="col-12 col-md-6">
                     <label className="form-label">Comments</label>
                     <input onChange={formik.handleChange} type="text" name="comments" className="form-control" />
                   </div>
                
                <div className="text-center">
                    <button className="btn btn-warning form-control" type="submit"> Add </button>
                    <Link className="btn btn-danger form-control mt-2" to="/admin-dashboard">Cancel</Link>
                </div>
            </form>
        </div>
    )
}