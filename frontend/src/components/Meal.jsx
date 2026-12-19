import { Link } from "react-router"
import { formatDate } from "../../lib/utils"

export default function Meal(meal) {
    return(
        
        <Link to={`/dinners/${meal.meal.meal_id}`} className="meal-card">
            <span className="meal-name">{ meal.meal.name }</span>
            <p className="meal-meat">{ meal.meal.meat_type }</p>
            <div className="meal-details">
                { meal.meal.book && meal.meal.page && <p>{ meal.meal.book } p.{ meal.meal.page }</p>}
                { meal.meal.last_had && <p>Last had: { formatDate(new Date(meal.meal.last_had)) }</p>}
            </div>
            
        </Link>

    )
}