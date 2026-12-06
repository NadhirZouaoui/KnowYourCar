import { type Car } from "../data";
import CarCard from "../components/carCard";
import { getEtatGeneral } from "../logic";

interface HomeProps {
  cars: Car[];
}
function Home(props: HomeProps) {
  return (
    <div className="flex flex-col items-center my-5 gap-y-10">
      {props.cars.map((car) => (
        <CarCard
          key={car.id}
          id={car.id}
          img={car.imagePath}
          name={car.name}
          description={car.description}
          etat={getEtatGeneral(car)}
        />
      ))}
    </div>
  );
}

export default Home;
