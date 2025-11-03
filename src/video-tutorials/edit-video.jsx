import axios from "axios";
import { useFormik } from "formik";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

export function EditVideo(){

    const [categories, setCategories] = useState([{category_id:0, category_name:null}]);
    const [video, setVideo] = useState({
            title: null,
            description:null,
            url:null,
            likes:0,
            views:0,
            dislikes:0,
            category_id:0,
            comments:null
        })

    let navigate = useNavigate();
    let params = useParams();
    const formik = useFormik({
        initialValues: {
            title: video.title,
            description:video.description,
            url: video.url,
            likes: video.likes,
            views: video.views,
            dislikes:video.dislikes,
            category_id:video.category_id,
            comments:video.comments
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
            axios.put(`https://video-library-4ine.onrender.com/videos/${params.id}`, parsedVideo)
            .then(()=>{console.log('Updated..')})
            alert('Video Updated Successfully..');
            navigate('/admin-dashboard');
        },
        enableReinitialize : true
    })

    function LoadCategories(){
        axios.get(`https://video-library-4ine.onrender.com/categories`)
        .then(response=>{
            response.data.unshift({category_id:-1, category_name:'Select Category'});
            setCategories(response.data);
            
        })
    }

    function LoadVideo(){
        axios.get(`https://video-library-4ine.onrender.com/videos/${params.id}`)
        .then(response=>{
             setVideo(response.data);
             
        })
    }

    useEffect(()=>{
        LoadCategories();
        LoadVideo();
    },[])

    return(
        <div className="bg-light p-2 w-100">
            <h3>Edit Video</h3>
            <form onSubmit={formik.handleSubmit} className="row g-3 border border-1 rounded shadow mt-3 p-3">
                <div className="col-12 col-md-6">
                    <label className="form-label">Title</label>
                    <input onChange={formik.handleChange} value={formik.values.title} type="text" name="title" className="form-control"/>
                </div>
                    
                <div className="col-12 col-md-6">
                    <label className="form-label">Description</label>
                    <input onChange={formik.handleChange} value={formik.values.description} type="text" name="description" className="form-control" />
                </div>
                <div className="col-12 col-md-6">
                    <label className="form-label">Url</label>
                    <input onChange={formik.handleChange} value={formik.values.url} type="text" name="url" className="form-control" />
                </div>
                <div className="col-12 col-md-6">
                    <label className="form-label">Views</label>
                    <input onChange={formik.handleChange} value={formik.values.views} type="text" name="views" className="form-control" />
                </div>
                <div className="col-12 col-md-6">
                    <label className="form-label">Likes</label>
                    <input onChange={formik.handleChange} value={formik.values.likes} type="text" name="likes" className="form-control" />
                </div>
                <div className="col-12 col-md-6">
                    <label className="form-label">Dislikes</label>
                    <input onChange={formik.handleChange} value={formik.values.dislikes} type="text" name="dislikes" className="form-control" />
                </div>
                <div className="col-12 col-md-6">
                    <label className="form-label">Category</label>
                    
                        <select name="category_id" value={formik.values.category_id} onChange={formik.handleChange} className="form-select">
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
                    <input onChange={formik.handleChange} value={formik.values.comments} type="text" name="comments" className="form-control" />
                </div>
                <div className="text-center">
                    <button className="btn btn-success mx-2" type="submit"> Save </button>
                    <Link className="btn btn-warning" to="/admin-dashboard">Cancel</Link>
                </div>
                
            </form>
        </div>
    )
}