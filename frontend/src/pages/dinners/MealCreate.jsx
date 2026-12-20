import { useState } from "react"
import api from "../../../lib/axios"
import { Link, useNavigate } from "react-router"

export default function MealCreate () {
    const [name, setName] = useState("")
    const [meat_type, setMeatType] = useState("")
    const [book, setBook] = useState("")
    const [page, setPage] = useState(0)

    const navigate = useNavigate()

    async function handleSubmit(e) {
        e.preventDefault()
        if(!name.trim() || !meat_type.trim()){
            return
        }
        try {
            await api.post("/dinners", {
                name,
                meat_type,
                book,
                page
            })
            navigate("/dinners")
        } catch(error) {
            console.log(error)
        }
    }

    return(
        <div className="create-form">
            <Link to={"/dinners"} className="link-button"> Go Back </Link>
            <h2 className="form-name">Add New Meal</h2>
            <form onSubmit={handleSubmit} className="meal-form">
                <div className="name-meat">
                    <label>
                        <span>Name</span>
                    </label>
                    <input type="text"
                    placeholder="Meal Name"
                    value={name}
                    onChange={(e)=> setName(e.target.value)}
                    />
                    <label>
                        <span>Meat Type</span>
                    </label>
                    <input type="text"
                    placeholder="Meat type"
                    value={meat_type}
                    onChange={(e)=> setMeatType(e.target.value)}
                    />  
                </div>
                <div className="book-page">
                    <label>
                        <span>Book</span>
                    </label>
                    <input type="text"
                    placeholder="Book"
                    value={book}
                    onChange={(e)=> setBook(e.target.value)}
                    />
                    <label>
                        <span>Page</span>
                    </label>
                    <input type="number"
                    placeholder="Page"
                    value={page}
                    onChange={(e)=> setPage(e.target.value)}
                    />    
                </div>
                <button type="submit">Add Meal</button>
            </form>
        </div>
    )
}