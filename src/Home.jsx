import {useState,useRef} from "react";
import {ToastContainer,toast} from "react-toastify";
import axios from "axios";

function Home()
{
	const rName=useRef();
	const rTitle=useRef();
	const rReview=useRef();

	const[name,setName]=useState("");
	const[title,setTitle]=useState("");
	const[review,setReview]=useState("");
	const[msg,setMsg]=useState("");

	const hName=(event)=>{setName(event.target.value);}
	const hTitle=(event)=>{setTitle(event.target.value);}
	const hReview=(event)=>{setReview(event.target.value);}

	const sr=(event)=>{
		event.preventDefault();

		if(name==="")
		{
			toast.error("name is empty");
			setMsg("");
			rName.current.focus();
			return;
		}
		if(title==="")
		{
			toast.error("title is empty");
			setMsg("");
			rTitle.current.focus();
			return;
		}
		if(review==="")
		{
			toast.error(" review is empty");
			setMsg("");
			rReview.current.focus();
			return;
		}

		let data={name,title,review};
		let url="https://br-be-28dec26.onrender.com/sr";
		axios.post(url,data)
		.then(res=>{
			setMsg("thank you for the review");
			setTitle("");
			setName("");
			setReview("");
			rName.current.focus();			
		})
		.catch(err=>{
			setMsg("create issue "+err);
		});
	}

	return(		
	<>
		<h1>Home Page</h1>
		<ToastContainer/>
		<div className="fc">
		<form onSubmit={sr}>
			<input type="text"
				placeholder="enter your name"
				ref={rName}
				onChange={hName}
				value={name}
			/>
			<br/><br/>
			<input type="text"
				placeholder="enter Book title"
				ref={rTitle}
				onChange={hTitle}
				value={title}
			/>
			<br/><br/>
			<textarea
				placeholder="Enter book review"
				row={3}
				cols={30}
				ref={rReview}
				onChange={hReview}
				value={review}
			></textarea>
			<br/><br/>
			<input type="submit"
				value="save review"
			/>
		</form>
		</div>
		<h2>{msg}</h2>
	</>
	);
}

export default Home;