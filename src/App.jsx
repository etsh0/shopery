import { BrowserRouter } from "react-router-dom";
import AppRouter from "./router/AppRouter";
import Navbar from "./components/Navbar";
import { Toaster } from "react-hot-toast";

export default function App() {
    return (
        <>
            <BrowserRouter>
                <Toaster
                    position="top-right"
                    reverseOrder={false}
                />
                <Navbar />
                <AppRouter />
            </BrowserRouter>
        </>
    )
}