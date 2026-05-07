import "./index.css";
const DonorCard = ({ donor }) => {
  return (
    <div className="card">
      <h3>{donor.name}</h3>
      <p>Blood: {donor.blood}</p>
      <p>City: {donor.city}</p>
    </div>
  );
};
export default DonorCard;