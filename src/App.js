import {
  BrowserRouter,
  Route,
  Routes,
} from "react-router-dom";

import EmployeeList from "./components/EmployeeList";
import CreateEmployee from "./components/CreateEmployee";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<EmployeeList />}
        />

        <Route
          path="/employee/create"
          element={<CreateEmployee />}
        />

        <Route
          path="*"
          element={
            <div className="message">
              Page not found
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;