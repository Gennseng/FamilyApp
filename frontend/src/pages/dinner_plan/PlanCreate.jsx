import { useState, useEffect } from "react";
import api from "../../../lib/axios";
import Navbar from "../../components/Navbar";
import Meal from "../../components/Meal";
import { useNavigate } from "react-router";

export default function PlanCreate() {
    const [meal, setMeal] = useState([])

    const navigate = useNavigate()

    useEffect(() => {
        async function fetchMeal() {
            try {
                const res = await api.get("/plan")
                setMeal(res.data)
            } catch (error) {
                console.log("Error fetching meal plan", error)
            }
        }
        fetchMeal()
    }, [])
    
    async function addToPlan() {
        const meal_id = meal[0].meal_id
        try {
            await api.post("/plan", {
                meal_id
            })
            await api.post(`/plan/${meal_id}`)
            navigate("/dinnerplan")
        } catch (error) {
            console.log("Could not add meal to plan!", error)
        }
    }

    function handleRefresh() {
        window.location.reload();
    };

    return(
        <div>
            <Navbar />
                <div className="meals">
                    {meal.map((meal)=> (
                        <Meal key={ meal.meal_id } meal={meal}/>
                    ))}
                </div>
                <div className="options">
                    <button type="button" onClick={handleRefresh}>no</button>
                    <button onClick={addToPlan}>yes</button>
                </div>
        </div>
    )
}