import React, {useEffect, useState} from "react";
import axios from "axios";
import 'bootstrap/dist/css/bootstrap.min.css';

function App(){

const [data,setData]=useState([]);
const [editId,setEditId]=useState(null);
const [form,setForm]=useState({
 customer_name:"",
 contact_number:"",
 email:"",
 table_number:"",
 number_of_guests:"",
 booking_date:"",
 booking_time:"",
 special_request:"",
 advance_payment:""
});

const fetchData=()=>{
 axios.get("http://localhost:5000/bookings")
 .then(res=>setData(res.data));
};

useEffect(()=>{ fetchData(); },[]);

const handleChange=(e)=>{
 setForm({...form,[e.target.name]:e.target.value});
};

const handleSubmit=()=>{
 axios.post("http://localhost:5000/add",form)
 .then(()=>{
  alert("Booking Added Successfully");
  fetchData();
 });
};

const deleteBooking=(id)=>{
 axios.delete(`http://localhost:5000/delete/${id}`)
 .then(()=>{
  alert("Deleted");
  fetchData();
 });
};
const editBooking=(item)=>{
 setForm(item);
 setEditId(item.booking_id);
};
const updateBooking=()=>{
 axios.put(`http://localhost:5000/update/${editId}`,form)
 .then(()=>{
  alert("Updated");
  setEditId(null);
  fetchData();
 });
};


return(
<div className="container mt-4">
<h2 className="text-center">🍽 Restaurant Table Booking</h2>

<input name="customer_name" value={form.customer_name} placeholder="Customer Name" className="form-control m-1" onChange={handleChange}/>
<input name="contact_number" value={form.contact_number} placeholder="Contact Number" className="form-control m-1" onChange={handleChange}/>
<input name="email" value={form.email} placeholder="Email" className="form-control m-1" onChange={handleChange}/>
<input name="table_number" value={form.table_number} placeholder="Table Number" className="form-control m-1" onChange={handleChange}/>
<input name="number_of_guests" value={form.number_of_guests} placeholder="Guests" className="form-control m-1" onChange={handleChange}/>
<input type="date" name="booking_date" value={form.booking_date} className="form-control m-1" onChange={handleChange}/>
<input type="time" name="booking_time" value={form.booking_time} className="form-control m-1" onChange={handleChange}/>
<input name="special_request" value={form.special_request} placeholder="Special Request" className="form-control m-1" onChange={handleChange}/>
<input name="advance_payment" value={form.advance_payment} placeholder="Advance Payment" className="form-control m-1" onChange={handleChange}/>

{editId ? (
<button className="btn btn-warning mt-2" onClick={updateBooking}>Update Booking</button>
) : (
<button className="btn btn-success mt-2" onClick={handleSubmit}>Add Booking</button>
)}
<hr/>

<h4>All Bookings</h4>

<table className="table table-bordered">
<thead>
<tr>
<th>ID</th>
<th>Name</th>
<th>Table</th>
<th>Date</th>
<th>Time</th>
<th>Action</th>
</tr>
</thead>

<tbody>
{data.map((item)=>(
<tr key={item.booking_id}>
<td>{item.booking_id}</td>
<td>{item.customer_name}</td>
<td>{item.table_number}</td>
<td>{item.booking_date}</td>
<td>{item.booking_time}</td>
<td>
<button className="btn btn-primary m-1" onClick={()=>editBooking(item)}>Edit</button>

<button className="btn btn-danger m-1"
onClick={(e)=>{
 e.preventDefault();
 deleteBooking(item.booking_id);
}}>
Delete
</button>
</td>

</tr>
))}
</tbody>
</table>

</div>
);
}

export default App;
