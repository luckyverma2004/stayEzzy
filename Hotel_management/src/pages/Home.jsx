import RoomCard from "../components/RoomCard";

function Home() {
  const rooms = [
    { id: 1, name: "Deluxe Room", price: 2000 },
    { id: 2, name: "Luxury Room", price: 3500 },
    { id: 3, name: "Suite Room", price: 5000 },
  ];

  return (
    <div>
      <h1>Hotel Rooms</h1>

      {rooms.map((room) => (
        <RoomCard
          key={room.id}
          name={room.name}
          price={room.price}
        />
      ))}
    </div>
  );
}

export default Home;
