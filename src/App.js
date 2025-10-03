import {useState} from "react";
import PainelDeUsuario from "./components/PainelDeUsuario";
import './App.css'

export default function App(){
  const[estaLogado,setestaLogado] = useState(true);
  function mudaEstado(estado){
    setestaLogado(estado);
  }
  return(
    <PainelDeUsuario estaLogado={estaLogado} mudaEstado={mudaEstado}/>
  )
}