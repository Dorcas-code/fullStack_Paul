import { useState } from "react";
import Input from "./components/Input";
import "./App.css";

function App() {
  let [search, setSearch] = useState("");

  return (
    <>
      <Input />
    </>
  );
}

export default App;
