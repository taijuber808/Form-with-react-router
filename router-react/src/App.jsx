import { BrowserRouter, Routes, Route } from "react-router-dom";
import Form from "./Pages/Form";
import Display from "./Pages/Display";
import Delete from "./Pages/Delete";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Form />} />
          <Route path="/Display" element={<Display />} />
          <Route path="/delete/:id" element={<Delete />} />
          <Route path="/edit/:id" element={<Form />} />

        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
