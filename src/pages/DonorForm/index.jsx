import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./index.css";

const DonorForm = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [bloodGroup, setBloodGroup] = useState("A+");
  const [phone, setPhone] = useState(""); // added phone state
  const [location, setLocation] = useState("");
  const navigate = useNavigate();

  const validatePhone = (p) => {
    // simple validation: allow optional + and 7-15 digits
    return /^\+?\d{7,15}$/.test(p);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      alert("Name is required");
      return;
    }
    if (!phone.trim() || !validatePhone(phone.trim())) {
      alert("Please enter a valid phone number (7-15 digits, optional +)");
      return;
    }

    const donors = JSON.parse(localStorage.getItem("donors")) || [];
    const newDonor = {
      name: name.trim(),
      age: age ? parseInt(age, 10) : null,
      bloodGroup,
      phone: phone.trim(), // saved phone
      location: location.trim(),
      createdAt: Date.now(),
    };

    donors.push(newDonor);
    localStorage.setItem("donors", JSON.stringify(donors));
    navigate("/search");
  };

  return (
    <div className="donor-form-page">
      <h2>Become a Donor</h2>
      <form className="donor-form" onSubmit={handleSubmit}>
        <label>
          Full name
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            placeholder="John Doe"
          />
        </label>

        <label>
          Phone number
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
            placeholder="+1234567890"
          />
        </label>

        <label>
          Age
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            min="0"
            placeholder="30"
          />
        </label>

        <label>
          Blood group
          <select value={bloodGroup} onChange={(e) => setBloodGroup(e.target.value)}>
            <option>A+</option>
            <option>A-</option>
            <option>B+</option>
            <option>B-</option>
            <option>AB+</option>
            <option>AB-</option>
            <option>O+</option>
            <option>O-</option>
          </select>
        </label>

        <label>
          Location
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="City, State"
          />
        </label>

        <button type="submit">Register as Donor</button>
      </form>
    </div>
  );
};

export default DonorForm;