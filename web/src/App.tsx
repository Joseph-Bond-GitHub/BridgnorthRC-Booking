// This file contains the actual UI code
import { BrowserRouter, Routes, Route } from "react-router";
import HealthPage from './pages/HealthPage.tsx';
import BoatsListPage from './pages/BoatsListPage.tsx';
import Header from "./pages/Header.tsx";
import HomePage from "./pages/HomePage.tsx";

export default function App() {


  return ( // <> needed to maintain hierarchy of elements when several adjacent elements used
  <>
    <BrowserRouter>
      <Header/>
      <Routes>
        <Route path="/" element={<HomePage />}/>
        <Route path="/health" element={<HealthPage />}/>
        <Route path="/boats" element={<BoatsListPage />}/>
      </Routes>
    </BrowserRouter>
  </>

  );
}
