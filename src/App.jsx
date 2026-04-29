
import { Profiler, useEffect, useState } from "react";
import Navbar from "./Navbar";
import Kontenübersicht from "./Kontenübersicht";
import Home from "./Home";
import { Routes, Route } from "react-router-dom";
import About from "./About";
import Contact from "./Contact";
import Dashboard from "./Dashboard";
import Profile from "./Profile"
import Settings from "./Settings"
import Bankkonto from "./Bankkonto"
import Layout from "./Layout";

function App() {

  const [eigene, seteigene] = useState([])

  const aktien = [{name: "s&p 5000", price: 2500, anzahl: 0},{name: "nasdaq100", price: 3478, anzahl: 0}]

const [show, setshow] = useState(false)

const [amount, setamount] = useState(null)

  const [vermögen, setvermögen] = useState(()=> {
    const saved = localStorage.getItem("vermögen");
    return saved ? JSON.parse(saved) : 0;
  });
  const [add, setadd] = useState("");

  const [aktienadd, setaktienadd] = useState("")

  const [transactions, settransactions] = useState(()=>{
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : []
  });

  const [aktienkonto, setaktienkonto] = useState(()=>{
    const saved = localStorage.getItem("aktienkonto")
    return saved ? JSON.parse(saved) : 0
  })
  
  useEffect(()=>{
    localStorage.setItem("vermögen", JSON.stringify(vermögen))
  },[vermögen])

  useEffect(()=> {
localStorage.setItem("aktienkonto", JSON.stringify(aktienkonto))
  },[aktienkonto])

  useEffect(()=> {
    localStorage.setItem("transactions", JSON.stringify(transactions))
  },[transactions])

  const addtransaction = (data) => {const newtransaction = {
    id: Date.now(),
    amount: data.amount,
    category: data.category
  };

    settransactions([...transactions, newtransaction]);
  };

  const deletetransaction = (id) => {
  const updated = transactions.filter((t) => t.id !== id);
  settransactions(updated);
};



  return (
    <div className="struktur">
      <Navbar />

    <Routes>

      <Route path="/" element={<Layout />}>
        <Route index element={
        <Home 
        seteigene={seteigene}
        eigene={eigene}
        aktien={aktien}
        setamount={setamount}
        amount={amount}
        show={show}
        setshow={setshow}
        aktienadd={aktienadd}
        setaktienadd={setaktienadd}
        aktienkonto={aktienkonto}
        setaktienkonto={setaktienkonto}
        vermögen={vermögen}
        setvermögen={setvermögen}
        add={add}
        setadd={setadd}
        addtransaction={addtransaction}
        transactions={transactions}
        deletetransaction={deletetransaction}/> }/>
        <Route path="about" element={<About/>}/>
         <Route path="kontenübersicht" element={<Kontenübersicht/>}/>
        <Route path="dashboard" element={<Dashboard
        vermögen={vermögen} />}>
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        <Route path="bankkonto" element={<Bankkonto 
        vermögen={vermögen}
        setvermögen={setvermögen}
        aktienkonto={aktienkonto}/>
          } 
        />


        
      </Route>

    

    </Routes>
    </div>
  );
}

export default App;
