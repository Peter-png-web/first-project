// src/App.jsx

import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [countries, setCountries] = useState([]);   // The fetched data
  const [loading, setLoading]     = useState(true); // True while fetching
  const  [error, setError]         = useState(null); // Error message if fetch fails

  useEffect(() => {

     // IMPORTANT: useEffect's callback cannot be async directly.
     // Solution: define an async function inside it, then call it.
      async function fetchCountries() {
       try {
         const response = await fetch(
          'https://restcountries.com/v3.1/region/africa? fields=name,flags,population,capital'
         );

          // Always check if the response was successful
           if (!response.ok) {
             throw new Error('Failed to fetch. Status: ' + response.status);
           }

            const data = await response.json();  // Parse JSON
             setCountries(data);                   // Store in state

      } catch (err) {
         setError(err.message);  // Store the error message
      } finally {
        setLoading(false);      // Always turn off loading, success or failure
        
      }
  }

  fetchCountries();  // Call the async function

   }, []);  // Empty array = fetch once when component mounts

   // STATE 1: Still loading
    if (loading) return <p className='status'>Loading countries...</p>;

     // STATE 2: Fetch failed
      if (error)   return <p className='status error'>Error: {error}</p>;

       // STATE 3: Loaded but empty (API returned no results)
        if (countries.length === 0) return <p className='status'>No countries found.</p>;  
        
        // STATE 4: Success — render the data
        return(
            <div className='container'>
               <h1>African Countries ({countries.length})</h1>
                <div className='card-grid'>
                   {countries.map(country => (
                    <div key={country.name.common} className='country-card'>
                       <img              
                       src={country.flags.svg}              
                       alt={`Flag of ${country.name.common}`}
                        />
                         <h3>{country.name.common}</h3>
                          <p>Capital: {country.capital?.[0] ?? 'N/A'}</p>
                           <p>Population: {country.population.toLocaleString()}</p>
                </div>
                 ))}
            </div>
             </div>
        );
  }

  export default App;