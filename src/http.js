export async function fetchMeals() {
    const res = await fetch('http://localhost:3000/meals');
    if (!res.ok) {
        throw new Error('Error in fetching data');
    }
    const meals = await res.json();
    return meals;
}