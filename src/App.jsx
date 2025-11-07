import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'




// src/App.jsx (top of file)
const weatherForecasts = [
  { day: 'Mon', img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-components-lab/assets/day.svg',   imgAlt: 'sun icon',                       conditions: 'sunny',  time: 'Morning' },
  { day: 'Tue', img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-components-lab/assets/night.svg',  imgAlt: 'moon icon',                      conditions: 'clear',  time: 'Night' },
  { day: 'Wed', img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-components-lab/assets/stormy.svg', imgAlt: 'clouds with lightning icon',     conditions: 'stormy', time: 'All Day' },
  { day: 'Thu', img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-components-lab/assets/cloudy-day.svg',  imgAlt: 'sun overcast by clouds icon', conditions: 'overcast', time: 'Evening' },
  { day: 'Fri', img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-components-lab/assets/cloudy-night.svg', imgAlt: 'moon overcast by clouds icon', conditions: 'cloudy', time: 'Night' },
];

// src/App.jsx
import WeatherForecast from './components/WeatherForecast/WeatherForecast';

//add a <section> tag that will surround all of the WeatherForecast
const App = () => {
  return (
    <>
      <h1>Local Weather</h1>
      <section>
        {weatherForecasts.map((wf) => (
          <WeatherForecast
            key={wf.day}          // unique key for React list
            day={wf.day}
            img={wf.img}
            imgAlt={wf.imgAlt}
            conditions={wf.conditions}
            time={wf.time}
          />
        ))}
      </section>
    </>
  );
};

export default App;
