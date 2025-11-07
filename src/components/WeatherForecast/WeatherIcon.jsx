// shows only the image
//WeatherIcon: handles only the <img> tag  single responsibility.
const WeatherIcon = ({ src, alt }) => {
  return <img src={src} alt={alt} />;
};
export default WeatherIcon;
