import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./index.css";

export default function Interested() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const navigate = useNavigate();

  const validatePhone = (p) => /^\+?\d{7,15}$/.test(p);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return alert("Name is required");
    if (!phone.trim() || !validatePhone(phone.trim()))
      return alert("Enter a valid phone (7-15 digits, optional +)");

    const list = JSON.parse(localStorage.getItem("interested")) || [];
    list.push({ name: name.trim(), phone: phone.trim(), note: note.trim(), createdAt: Date.now() });
    localStorage.setItem("interested", JSON.stringify(list));
    navigate("/"); // or navigate to a thank-you page
  };

  return (
    <div className="interested-page">
      <h2>I'm Interested to Donate</h2>
      <form className="interested-form" onSubmit={handleSubmit}>
        <label>Full name<input value={name} onChange={(e) => setName(e.target.value)} required placeholder="John Doe" /></label>
        <label>Phone<input value={phone} onChange={(e) => setPhone(e.target.value)} required placeholder="+1234567890" /></label>
        <label>Note (optional)<textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="Available on weekends..." /></label>
        <button type="submit">Submit Interest</button>
      </form>
    </div>
  );
}