import React from"react";


const MensagemDeBoasVindas = ()=>{
    return <h1>Bem-vindo ao Painel de Controle</h1>
}

const MensagemDeLogin = () =>{
    return <p>Por Favor, faça login para continuar</p>
}

function PainelDeUsuario ({estaLogado, mudaEstado}){
const mensagem = estaLogado ? "Você esta logado! " : "Você não esta logado"

const BotaoDeLogout = () =>{
    return(
        estaLogado && <button onClick={()=>(mudaEstado(!estaLogado))}>Sair</button>)}
        const renderizaConteudo = () =>{
            if (estaLogado){
                return(
                    <div>
                        <MensagemDeBoasVindas/>
                        <BotaoDeLogout/>
                    </div>
                )
            }else{
                return(
                    <div>
                        <MensagemDeLogin/>
                        <button OnClick= {()=>(mudaEstado(!estaLogado))}>Entrar</button>
                    </div>
                )
            }
        }
        return(
            <div>
                <h2>Renderização Condicional</h2>
                <p>{mensagem}</p>
                {renderizaConteudo()}
            </div>
        )
}
export default PainelDeUsuario;