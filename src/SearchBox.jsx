
import React, { useState } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import SearchIcon from '@mui/icons-material/Search';
import './SearchBox.css';
const API_URL = import.meta.env.VITE_API_URL;
const API_KEY = import.meta.env.VITE_API_KEY;



const SearchBox = ({ updateInfo }) => {
  let [city, setCity] = useState("");
  const [error, setError] = useState(false);

  let getWeatherInfo = async () => {
    try {
      let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
      let jsonRes = await response.json();

      if (jsonRes.cod !== 200) {  
        throw new Error(jsonRes.message);
      }

      let result = {
        city: city,
        temp: jsonRes.main.temp,
        minTemp: jsonRes.main.temp_min,
        maxTemp: jsonRes.main.temp_max,
        feels_like: jsonRes.main.feels_like,
        humidity: jsonRes.main.humidity,
        weather: jsonRes.weather[0].description
      };
      return result;
    } catch (err) {
      console.error(err);
      throw err; 
    }
  };

  let handleChange = (event) => {
    setCity(event.target.value);
  };

  let handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setError(false);
      let info = await getWeatherInfo();
      updateInfo(info);
      setCity("");
    } catch (error) {
      console.error(error);
      setError(true); 
    }
  };

  return (
    <div className='search-box'>
      <h3>  Weather React App</h3>
      <form onSubmit={handleSubmit}>
        <div className='field'>
          <TextField 
            id="city" 
            label=" Enter City Name" 
            variant="outlined" 
            value={city} 
            onChange={handleChange} 
            required
            
          />
          <Button 
            variant="contained" 
            endIcon={<SearchIcon />} 
            type='submit' 
            size='large'
            
          >
            Search
          </Button>
        </div>
      </form>
      {error && <p style={{ color: "red", fontWeight:"bold", backgroundColor:"white", borderRadius:"10px ", padding:"10px" }}>No such place exists!</p>}
    </div>
  );
};

export default SearchBox;
