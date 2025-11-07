// src/components/WeatherForecast/WeatherForecast.jsx
import './WeatherForecast.css'; // bring in styles

// const WeatherForecast = ({ day, img, imgAlt, conditions, time }) => {
//   // props = one forecast's data
//   //here i can say to organize the data like first shoul be day and img ... and i have the classname for css 
//   return (
//     <div className="weather">
//       <h2>{day}</h2>
//       <img src={img} alt={imgAlt} />
//       <p><span>conditions: </span>{conditions}</p>
//       <p><span>time: </span>{time}</p>
//     </div>
//   );
// };

// export default WeatherForecast;

import './WeatherForecast.css';
import WeatherIcon from './WeatherIcon';
import WeatherData from './WeatherData';

const WeatherForecast = ({ day, img, imgAlt, conditions, time }) => {
  return (
    <div className="weather">
      <WeatherData day={day} conditions={conditions} time={time} />
      <WeatherIcon src={img} alt={imgAlt} />
    </div>
  );
};

export default WeatherForecast;
