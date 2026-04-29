
import "./styles.css";
import { Link } from "react-router-dom";

function Home({
  vermögen,
  setvermögen,
  add,
  setadd,
  addtransaction,
  transactions,
  deletetransaction,
  aktienkonto,
  setaktienkonto,
  aktienadd,
  setaktienadd,
  show,
  setshow,
  amount,
  setamount,
  aktien,
  eigene,
  seteigene          
}) { 
  
  const handlecategory = (category) => {
    if (!amount) return;

    setvermögen(prev => prev - amount);

    addtransaction({
      amount: -amount,
      category: category
    })

    setshow(false)
    setamount("")
    setadd("")
  }

  const hinzufügen = (aktie) => {

    if (eigene[!aktie]){
    seteigene(prev => [...prev, aktie] )
  
    setaktienkonto(prev => prev + aktie.price)
  setvermögen(prev => prev + aktie.price)}

   else {aktie.anzahl++

    setaktienkonto(prev => prev + aktie.price)
      setvermögen(prev => prev + aktie.price)
   }
  }



  return (
    <div className="containerr">
      <input
        className="einfügen"
        placeholder="hinzufügen"        
        type="number"
        value={add}
        onChange={(e) => setadd(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            setvermögen(vermögen + Number(add));  
            setadd("");
            addtransaction({amount: Number(add), 
            category: "einnahme"})
          }
        }}
      />

      <input className="akt"
      type="number"
      placeholder="aktien"
      value={aktienadd}
      onChange={(e) =>setaktienadd(e.target.value)}
      onKeyDown={(e)=>{if (e.key === "Enter") {setaktienkonto(aktienkonto + Number(aktienadd))
        setaktienadd("")
      }}} />

      <p>Aktuelles Vermögen: {vermögen}</p>

      <button
        onClick={() => { if (Number(add) !== 0){
          setvermögen(vermögen + Number(add));
          addtransaction({amount: Number(add), 
            category: "einnahme"});
          setadd("");
        }}
      }
      >
        hinzufügen
      </button>

      <button
        onClick={() => {
          if (Number(add) !== 0 && add !== ""){
          setamount(Number(add))
          setshow(true)
        }}}
      >
        wegnehmen
      </button>

      <button onClick={()=> seteigene([])}>aktien entfernen</button>

      <button onClick={()=>{setvermögen(0)}}>reset</button>

      <Link to="/dashboard">Dashboard</Link>

      {transactions.map((t) => (
        <div key={t.id}>
          <span>{t.amount} CHF</span>

          <button onClick={() => deletetransaction(t.id)}>
            löschen
          </button>
        </div>
      ))}

      <p className="aktie">Aktienkonto: {aktienkonto}
        <button onClick={()=> {setaktienkonto(aktienkonto + Number(aktienadd))
            setaktienadd("")
        }}>ändern</button>
        <button onClick={()=> setaktienkonto(0)}>reset</button>
      </p>

{aktien.map((t, index) => (
  <p key={index}>
    {t.name} ({t.price} CHF)
    <button onClick={() => hinzufügen(t)}>
      hinzufügen
    </button>
  </p>
))}

{eigene.map((aktie, index) => (
  <p key={index}>{aktie.name} {aktie.anzahl}</p>
))}



      {show && (
        <div>

          <h1>wofür war das ?</h1>

          <div className="buttons">

          <button onClick={()=> handlecategory("essen")}>essen</button>

          <button onClick={()=> handlecategory("kleidung")}>kleidung</button>

          </div>
        </div>
      )}
    </div>
  );
}

export default Home;








