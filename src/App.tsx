import { useState, type HtmlHTMLAttributes } from "react";
import { APITester } from "./APITester";
import logo from "./logo.svg";
import reactLogo from "./react.svg";
import axios from "axios";

export function App() {
  const [value1, setvalue1] = useState("");
  const [value2, setvalue2] = useState("");

  async function get_input() {
    const input1 = document.getElementById("titel") as HTMLInputElement;
    const input2 = document.getElementById("discription") as HTMLInputElement;
    const inpvalue1 = input1.value;
    const inpvalue2 = input2.value;
    setvalue1(inpvalue1);
    setvalue2(inpvalue2);
    let res = await axios.post("http://localhost:5000/post", {
      titel: value1,
      discription: value2,
    });

    console.log(res);
  }

  return (
    <div>
      <h2>titel</h2>
      <input type="text" placeholder="titel" id="titel" />
      <h2>disception</h2>
      <input type="text" placeholder="discription" id="discription" />
      <div>
        <button onClick={get_input}>add</button>
      </div>
      <div>
        <button>show</button>
      </div>
    </div>
  );
}

export default App;
