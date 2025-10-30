import { useState } from "react"
export const WeatherApp = () => {
  const urlbase = 'https://api.openweathermap.org/data/2.5/weather'
  const ApiKey = '484b1a987a92c589a09caaccddf3a8f6'
  const [ciudad, setCiudad] = useState('')
  const [clima, setClima] = useState(null)
  const handleCambioCiudad = (e) =>{
    setCiudad(e.target.value)
  }
  const handleSubmit = (e) =>{
    e.preventDefault()
    if(ciudad.length > 0) fetchClima()
  }
const fetchClima= async() => {
  try {
      const responde = await fetch(`${urlbase}?q=${ciudad}&appid=${ApiKey}&units=metric&lang=es`)
      const data = await responde.json()
      setClima(data)
  } catch (error) {
    console.error(error)
  }
}
  return (
    <div className="container">
      <h1>Aplicacion del clima</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" value={ciudad} onChange={handleCambioCiudad}/>
        <button type="submit">Buscar</button>
      </form>
      {
        clima && (
          <div>
            <h2>{clima.name}</h2>
            <p>Temperatura:{ parseInt(clima?.main?.temp)}°C</p>
            <p>Condicion Meteorologica: {clima.weather[0].description}</p>
            <img src={`https://openweathermap.org/img/wn/${clima.weather[0].icon}@2x.png`}/>
          </div>
        )
      }
    </div>
  )
}
