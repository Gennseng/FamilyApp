import { useState, useEffect } from "react";
import api from "../../../lib/axios";
import Navbar from "../../components/Navbar";
import Meal from "../../components/Meal";
import { Link } from "react-router";

export default function Plan() {
    const [plan, setPlan] = useState([])

    useEffect(() => {
        async function fetchPlan() {
            try {
                const res = await api.get("/plan/list")
                setPlan(res.data)
            } catch (error) {
                console.log("Error fetching meal plan", error)
            }
        }
        fetchPlan()
    }, [])

    async function handleDelete() {
        if(!window.confirm("Clear plan?")) return
        try {
            await api.delete("/plan/list")
            window.location.reload();
        } catch(error) {
            console.log(error)
        }
    }  

    return(
        <div className="meal-list">
            <Navbar />
            { plan.length == 0 && <Link to={"/dinnerplan/create"} className="link-button">Create Dinner Plan</Link>}
            { plan.length > 0 && <Link to={"/dinnerplan/create"} className="link-button">Add to Dinner Plan</Link>}
            
            { plan.length > 0 && (
                <div className="meals">
                    {plan.map((meal)=> (
                        <Meal key={ meal.meal_id } meal={meal}/>
                    ))}
                </div>
            )}
        
            { plan.length > 0 && <button type="button" onClick={handleDelete} className="clear-dinner">Clear Dinner Plan</button>}
        </div>
    )
}


