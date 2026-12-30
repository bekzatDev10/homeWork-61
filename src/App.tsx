import './App.css'
import { useState, useEffect } from 'react'
import type { Country } from './interfaces'

const App = () => {
    const [countries, setCountries] = useState<Country[]>([])
    const [selectedCountry, setSelectedCountry] = useState<Country | null>(null)

    useEffect(() => {

        const fetchCountries = async () => {

            try {
                const response = await fetch('https://countries.dev/countries?fields=name,alpha3Code')

                const json:Country[] = await response.json();
                setCountries(json);

            } catch ( error ) {
                console.log( error )
            }
        }


        void fetchCountries()
    }, []);
    return (
        <>
            <h1>Страны мира</h1>
            <div className="layout">
                <div className="country-list">
                    { countries.map( country => (
                        <button
                            key={country.alpha3Code}
                            className="country"
                            onClick={() => setSelectedCountry(country)}
                        >
                            {country.name}
                        </button>
                    ))}
                </div>

                <div className="country-details">
                    { selectedCountry ? selectedCountry.name : 'Выберите страну' }
                </div>
            </div>
        </>
    )
}

export default App