import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import CardActionArea from "@mui/material/CardActionArea";
import cars from "./data";

interface carCardStats {
  key: number;
  img: string;
  name: string;
  description: string;
}

const CarCard = (stats: carCardStats) => {
  return (
    <Card
      sx={{
        width: "80%", // Takes up 100% of its parent container
        maxWidth: 500, // Prevents it from getting absurdly wide on huge monitors
      }}
    >
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image={stats.img}
          alt="MG_image"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            {stats.name}
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            {stats.description}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

function Home() {
  return (
    <div className="flex flex-col items-center my-5 gap-y-10">
      {cars.map((car) => (
        <CarCard
          key={car.id}
          img={car.imagePath}
          name={car.name}
          description={car.description}
        />
      ))}
    </div>
  );
}

export default Home;
