import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import PostView from "./components/PostView";
import AuthForm from "./components/AuthForm";
import "./styles.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PostView />} />
        <Route path="/auth" element={<AuthForm />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;