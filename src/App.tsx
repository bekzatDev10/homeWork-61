import './App.css'
import { useState, useEffect } from 'react'
import type { Country } from './interfaces'

const App = () => {
    const [countries, setCountries] = useState<Country[]>([])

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
                    Список стран { countries.length }
                    {countries.map((country: Country) => (
                        <div  key={ country.id } className="country">{ country.name }</div>
                    ))}
                </div>
                <div className="country-details">
                    Выберите страну
                </div>
            </div>
        </>
    )
}

export default App