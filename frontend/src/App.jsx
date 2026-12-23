import { Route, Routes } from "react-router"
import Index from "./pages"
import MealList from "./pages/dinners/MealList"
import MealCreate from "./pages/dinners/MealCreate"
import MealUpdate from "./pages/dinners/MealUpdate"
import Plan from "./pages/dinner_plan/Plan"
import PlanCreate from "./pages/dinner_plan/PlanCreate"

export default function App () {
    return(
        <>
            <Routes>
                <Route path="/" element={<Index />}></Route>

                <Route path="/dinners" element={<MealList />} />
                <Route path="/dinners/create" element={<MealCreate />} />
                <Route path="/dinners/:id" element={<MealUpdate />} />

                <Route path="/dinnerplan" element={<Plan />} />
                <Route path="/dinnerplan/create" element={<PlanCreate/>} />

            </Routes>
        </>
    )
}