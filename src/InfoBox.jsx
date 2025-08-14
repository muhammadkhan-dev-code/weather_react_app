import React from "react";
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import SevereColdIcon from '@mui/icons-material/SevereCold';
import SunnyIcon from '@mui/icons-material/Sunny';
import './InfoBox.css';


const InfoBox = ({info}) => {
const HOT_URL="https://images.unsplash.com/uploads/14121010130570e22bcdf/e1730efe?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
const COLD_URL="https://images.unsplash.com/photo-1476400424721-e25994a9f0ff?q=80&w=1347&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
const RAINY_URL="https://images.unsplash.com/photo-1433863448220-78aaa064ff47?q=80&w=1331&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

  return (
    <div className="infoBox" >
      <h2 >Weather Information </h2>
<div className="card-container">
      <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}

        image={info.humidity>80 ? RAINY_URL:info.temp>15?HOT_URL:COLD_URL }

        title="green iguana"
      />
      <CardContent >
        <Typography gutterBottom variant="h5" component="div">
         {info.city} 
          &nbsp;  &nbsp; 
         {info.humidity>80 ? <ThunderstormIcon/>: (info.temp > 15 )?<SunnyIcon/>:<SevereColdIcon/>}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' } }  component={"span"} >
        <p> Temperature : {info.temp}&deg;C</p>
        <p> Max temperature :{info.maxTemp} &deg;C </p>
        <p> Min temperature : {info.minTemp} &deg;C </p>
        <p> Humidity : {info.humidity}</p>
        <p>  the Weather can be described as &nbsp; {info.weather} and feels like as {info.feels_like}</p>
    
        </Typography>
      </CardContent>
     
    </Card>
</div>
    </div>
  );
};
export default InfoBox;
