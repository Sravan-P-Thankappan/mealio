import React, { useEffect, useState } from 'react'
import { fetchMeals } from '../http';
import MealItem from './MealItem';

export default function Meals() {
    const [meals, setMeals] = useState([]);

    //----- Fetching available meals ------
    useEffect(() => {
        async function fetchData() {
            try {
                const data = await fetchMeals();
                setMeals(data)
            } catch (error) {
                console.log(error.message);
            }
        }
        fetchData();
    }, [])
    return (
        <ul id='meals'>
            {
                meals.map((meal)=>(<MealItem key={meal.id} meal={meal}/>))
            }
        </ul>
    )
}
