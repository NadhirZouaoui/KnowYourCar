import cars from "../data";
import CarCard from "../components/carCard";
import { getEtatGeneral } from "../logic";

function Home() {
  return (
    <div className="flex flex-col items-center my-5 gap-y-10">
      {cars.map((car) => (
        <CarCard
          key={car.id}
          id={car.id}
          img={car.imagePath}
          name={car.name}
          description={car.description}
          etat={getEtatGeneral(car.id)}
        />
      ))}
    </div>
  );
}

export default Home;
