import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Upload from "./components/Upload/Upload";
import { Routes, Route } from "react-router-dom";
import "./App.css";

function App() {
    return (
       <div className="app">

            <Navbar />

            <main>
                <Routes>
                    <Route path="/" element={<Upload />} />
                </Routes>
            </main>

            <Footer />

        </div>
    );
}

export default App;