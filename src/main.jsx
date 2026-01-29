import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import App from "./App.jsx";
import { CounterProvider } from './CounterContext/Counter.jsx'

import { Provider } from "react-redux";

import { store } from "../src/Components/Redux/Store.jsx";
import { Toaster } from "react-hot-toast"; 

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <CounterProvider>
        <App />
        <Toaster
      position="top-right"
      reverseOrder={false}
      toastOptions={{
        error: {
          style: {
            background: "#dc2626", // red
            color: "#fff",
          },
        },
      }}
    />
      </CounterProvider>
    </Provider>
  </StrictMode>,
);
