import {BrowserRouter as Router, Route, Routes} from 'react-router-dom';
import ListingsPage from './pages/ListingsPage';
import ListingDetailsPage from './pages/ListingDetailsPage';
import {createClient} from "@supabase/supabase-js";

const supabase = createClient(
    "https://xlhxuyonyfnnhhntrcuh.supabase.co",
    "nope"
)


function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<ListingsPage supabase={supabase}/>}/>
                <Route path="/listing/:id" element={<ListingDetailsPage supabase={supabase}/>}/>
            </Routes>
        </Router>
    );
}

export default App;
