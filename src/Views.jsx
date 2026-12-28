import {useState,useEffect} from "react";
import axios from "axios";

function Views()
{
	const [info,setInfo]=useState([]);

	useEffect(()=>{
		let url="https://br-be-28dec26.onrender.com/gr";
		axios.get(url)
		.then(res=>{
			setInfo(res.data);
		})
		.catch(err=>{
			alert("fetch issue "+err);
		});
	},[]);

	return(
	<>
		<h1>Views Page</h1>
		<table border={3}>
			<thead>
				<tr>
					<th>Name</th>
					<th>Title</th>
					<th>Review</th>
				</tr>
			</thead>
			<tbody>
			{
				info.map((e)=>(
					<>
						<tr>
							<td>{e.name}</td>
							<td>{e.title}</td>
							<td>{e.review}</td>								</tr>
					</>
				))
			}
			</tbody>
		</table>
	</>
	);
}

export default Views;