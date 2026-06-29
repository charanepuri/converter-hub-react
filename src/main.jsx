import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import App from "./App";

import { ThemeProvider } from "./context/ThemeContext";

import { ToastProvider } from "./components/Toast/ToastContext";
import "./styles/global.css";

ReactDOM.createRoot(document.getElementById("root")).render(
    <BrowserRouter>
        <ThemeProvider>
            <ToastProvider>
            <App />
             <Toaster
            position="top-right"
            reverseOrder={false}
        />
        
        </ToastProvider>
        </ThemeProvider>
    </BrowserRouter>
);