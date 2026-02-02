function RoomCard({ name, price }) {
  return (
    <div style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
      <h3>{name}</h3>
      <p>Price: ₹{price}</p>
      <button>Book Now</button>
      <button>submit</button>
    </div>
  );
}

export default RoomCard;
