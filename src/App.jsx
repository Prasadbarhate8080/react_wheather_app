import { useState, useEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [city, setCity] = useState("pune");
  let API_KEY = "4e725a54b5e100f51808d1406136cddf";
  const [temp, setTemp] = useState("");

  async function fetchData() {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
    try {
      const response = await fetch(url);
      if (!response.ok) { 
        throw new Error("City not found");
      }
      const data = await response.json();
      setTemp(data.main.temp);
    } catch (error) {
      console.error("Error fetching weather data:", error);
      setTemp("N/A");
    }
  }
  useEffect(()=>{
    fetchData();
  },[])
  return (
    <>
      <div className="h-screen w-full p-10">
        <h1 className="text-2xl font-medium">Todays Temprature</h1>
        <div className="mt-4">
          <input
            value={city}
            onChange={(e) => {
              setCity(e.target.value);
            }}
            type="text"
            placeholder="Enter City"
            className="border-1 indent-1 h-8 w-80 rounded-sm"
          />
          <button
            onClick={fetchData}
            className="px-2 py-1 rounded-md h-full cursor-pointer bg-blue-500 ml-5 text-white"
          >
            Find
          </button>
        </div>
        <div className="mt-10 ">
          <span className="text-3xl font-medium text-gray-700">{temp}&deg;C</span>
        </div>
      </div>
    </>
  );
}

export default App;
