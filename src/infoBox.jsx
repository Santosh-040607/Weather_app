import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import "./Infobox.css";
import Typography from '@mui/material/Typography';
export default function InfoBox({info}){
      const INIT_URL="https://images.unsplash.com/photo-1614484564972-e37b65b5a573?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8bmF0dXJlJTIwaW1hZ2V8ZW58MHx8MHx8fDA%3D";
      const HOT_URL="https://images.unsplash.com/photo-1561647784-2f9c43b07a0b?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8aG90JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D";
      const COLD_URL="https://images.unsplash.com/photo-1612208695882-02f2322b7fee?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29sZCUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D";
      const RAIN_URL="https://plus.unsplash.com/premium_photo-1671406233410-9727cf249910?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8cmFpbnklMjB3ZWF0aGVyfGVufDB8fDB8fHww";
      
  return (
  <div className="InfoBox">
    <div className="cardContainer">
    <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={info.humidity>80?RAIN_URL:info.temp>15?HOT_URL:COLD_URL}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}
        </Typography>
        <Typography variant="body2"  color="ext.secondary" component={"span"}>
          <p>Temperature={info.temp}&deg;C</p>
          <p>Humidity={info.humidity}</p>
          <p>Temperature max={info.tempMax}&deg;C</p>
          <p>Temperature min={info.tempMin}&deg;C</p>
          <p>The weather can be described as <i>{info.weather}</i> and  feels like{info.feelslike}&deg;C</p>
        </Typography>
      </CardContent>
     
    </Card>
    </div>
    </div>
    );
}