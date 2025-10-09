import React from "react";
import { Routes, Route } from "react-router-dom";
import HomePage from "./Com/HomePage";
import ProblemStatements from "./Com/ProblemStatements";

const App = () => {
    return (
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/problemstatements" element={<ProblemStatements />} />
        </Routes>
    );
};

export default App;
