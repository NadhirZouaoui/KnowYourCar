import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import CardActionArea from "@mui/material/CardActionArea";
import { CLASS_CSS_ETAT, type Etat } from "../data";
import "../App.css";

export interface carCardStats {
  key: number;
  id: number;
  img: string;
  name: string;
  description: string;
  etat: Etat;
}

export default function CarCard(stats: carCardStats) {
  return (
    <Card
      className={CLASS_CSS_ETAT[stats.etat].cssClass}
      sx={{
        width: "95%",
        maxWidth: 500,
        borderRadius: "20px",
        boxShadow: 20,
      }}
    >
      <CardActionArea component="a" href={`#/car/${stats.id}`}>
        <Box
          sx={{
            position: "relative",
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-end",
            pt: 9,
            pb: 1,
            overflow: "hidden",
          }}
        >
          {/* Background Watermark Text */}
          <Typography
            aria-hidden="true"
            sx={{
              position: "absolute",
              top: 6,
              left: "50%",
              transform: "translateX(-50%)",
              fontSize: { xs: "3.2rem", sm: "4.2rem" },
              fontWeight: 900,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              whiteSpace: "nowrap",
              color: "rgba(0, 0, 0, 0.15)",
              userSelect: "none",
              zIndex: 1,
            }}
          >
            {stats.name}
          </Typography>

          <CardMedia
            component="img"
            image={stats.img}
            alt={stats.name}
            sx={{
              position: "relative",
              zIndex: 2,
              width: "70%",
              maxHeight: 225,
              objectFit: "contain",
            }}
          />
        </Box>

        <CardContent
          sx={{
            pt: 1,
            textAlign: "center",
          }}
        >
          <Typography gutterBottom variant="h5" component="div">
            {CLASS_CSS_ETAT[stats.etat].label}
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            {stats.description}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
