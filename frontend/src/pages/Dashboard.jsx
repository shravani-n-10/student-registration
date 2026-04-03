import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API_BASE_URL from '../api/config';

export default function Dashboard() {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({ name: '', roll: '', course: '', gender: '' });
  const [msg, setMsg] = useState({ text: '', color: '' });
  const navigate = useNavigate();
  
  const API_URL = `${API_BASE_URL}/students`;
  const token = localStorage.getItem('token');

  const showMessage = (text, color) => {
    setMsg({ text, color });
    setTimeout(() => setMsg({ text: '', color: '' }), 2000);
  };

  const fetchStudents = async () => {
    try {
      const res = await fetch(API_URL, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.status === 401 || res.status === 403) {
        localStorage.removeItem('token');
        navigate('/login');
        return;
      }
      const data = await res.json();
      setStudents(data);
    } catch (error) {
      console.error("Error fetching students:", error);
    }
  };

  useEffect(() => {
    if (!token) {
      navigate('/login');
    } else {
      fetchStudents();
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.roll || !formData.course || !formData.gender) {
      showMessage("Please fill in all fields", "red");
      return;
    }

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      
      if (!res.ok) {
        showMessage(data.message || "Failed to add student", "red");
        return;
      }
      
      showMessage("Student added successfully", "green");
      setFormData({ name: '', roll: '', course: '', gender: '' });
      fetchStudents();
    } catch (error) {
      showMessage("Failed to add student", "red");
    }
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      try {
        await fetch(`${API_URL}/${id}`, {
          method: "DELETE",
          headers: { 'Authorization': `Bearer ${token}` }
        });
        fetchStudents();
        showMessage(`${name} has been deleted.`, "red");
      } catch (error) {
        showMessage("Failed to delete student", "red");
      }
    }
  };

  const handleClearAll = async () => {
    if (window.confirm("Are you sure you want to clear all students?")) {
      try {
        await fetch(API_URL, {
          method: "DELETE",
          headers: { 'Authorization': `Bearer ${token}` }
        });
        fetchStudents();
        showMessage("All students cleared", "red");
      } catch (error) {
        showMessage("Failed to clear students", "red");
      }
    }
  };

  return (
    <div className="container">
      <h1 style={{ marginTop: '20px' }}>🎓 Student Registration Dashboard</h1>
      <p className="subtext">Secure MERN Stack Application</p>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="card">
        <div className="form-group">
          <label>Student Name</label>
          <input type="text" placeholder="Enter name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
        </div>
        <div className="form-group">
          <label>Roll Number</label>
          <input type="text" placeholder="Enter roll number" value={formData.roll} onChange={e => setFormData({...formData, roll: e.target.value})} />
        </div>
        <div className="form-group">
          <label>Course</label>
          <select value={formData.course} onChange={e => setFormData({...formData, course: e.target.value})}>
            <option value="">Select Course</option>
            <option value="MERN Stack">MERN Stack</option>
            <option value="Frontend (HTML/CSS/JS)">Frontend (HTML/CSS/JS)</option>
            <option value="Python Basics">Python Basics</option>
          </select>
        </div>
        <div className="form-group">
          <label>Gender</label>
          <div className="radio-group">
            <label><input type="radio" name="gender" value="Male" checked={formData.gender === 'Male'} onChange={e => setFormData({...formData, gender: e.target.value})} />Male</label>
            <label><input type="radio" name="gender" value="Female" checked={formData.gender === 'Female'} onChange={e => setFormData({...formData, gender: e.target.value})} />Female</label>
            <label><input type="radio" name="gender" value="Other" checked={formData.gender === 'Other'} onChange={e => setFormData({...formData, gender: e.target.value})} />Other</label>
          </div>
        </div>
        <button type="submit" className="btn">Add Student</button>
        {msg.text && <p className={`msg ${msg.color}`}>{msg.text}</p>}
      </form>

      {/* TABLE */}
      <div className="card">
        <div className="table-head">
          <h2>📋 Student List</h2>
          <button type="button" onClick={handleClearAll} className="btn danger">Clear All</button>
        </div>
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Roll</th>
                <th>Course</th>
                <th>Gender</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student, index) => (
                <tr key={student._id}>
                  <td>{index + 1}</td>
                  <td>{student.name}</td>
                  <td>{student.roll}</td>
                  <td>{student.course}</td>
                  <td>{student.gender}</td>
                  <td><button onClick={() => handleDelete(student._id, student.name)} className="delete-btn">Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {students.length === 0 && <p className="empty">No students yet. Add the first one👆</p>}
      </div>
    </div>
  );
}
