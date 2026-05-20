'use client';

import { useState } from 'react';
import BtnCadastrar from './btnCadastrar';

export default function Modal({
  titulo = 'Título do Modal',
  children,
  textoBotao = 'Abrir Modal',
}) {

  // Estado do modal
  const [open, setOpen] = useState(false);

  /**
   * Abre o modal
   */
  const handleOpen = () => {
    setOpen(true);
  };

  /**
   * Fecha o modal
   */
  const handleClose = () => {
    setOpen(false);
  };

  return (
    <>
      {/* BOTÃO */}
      <button
        onClick={handleOpen}
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
      >
        {textoBotao}
      </button>

      {/* MODAL */}
      {open && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">

          {/* CAIXA DO MODAL */}
          <div className="bg-white w-100 max-w-2xl rounded-2xl shadow-xl p-6 relative animate-fadeIn">

            {/* BOTÃO FECHAR */}
            <button
              onClick={handleClose}
              className="absolute text-4xl top-3 right-3 text-gray-500 hover:text-gray-800"
            >
              ×
            </button>

            {/* TÍTULO */}
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              {titulo}
            </h2>

            {/* CONTEÚDO PRINCIPAL */}
            <div className="text-gray-700 leading-relaxed">
              {children}
            </div>

            <div className="text-black w-full ">
                <h3 >Titulo*</h3>
                    <input type="text" 
                     placeholder="Ex: Comprar pão" 
                    className="w-full mt-4 p-2 border  rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
             />
            </div>


            <div className="text-black  mt-3">
                <h3 >Descrição*</h3>
                    <input type="text" 
                     placeholder="Ex: Comprar pão" 
                    className="w-full mt-4 p-2 border  rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
             />
            </div>

            <div className="text-black w-full gap-2   flex mt-3">
              <div className="">
              <h1>Prioridade</h1>
              <form className="w-43 border-2 rounded  outline-none  rounded-2 appearance-none">
                <select className="w-full h-full px-1  appearance-none" name="prioridade" id="prioridade">
                  <option value="baixa">Baixa</option>
                  <option value="Média">Média</option>
                  <option className="" value="Alta">Alta</option>
                </select>
              </form>
              </div>

              <div className="">
                <h1>Status</h1>
                <form className="w-43 border-2 rounded outline-none  rounded-2 appearance-none">
                <select className="w-full h-full px-1 appearance-none" name="prioridade" id="prioridade">
                  <option  value="baixa">Pendente</option>
                  <option value="Média">Em Andamento</option>
                  <option value="Alta">Concluída</option>
                </select>
              </form> 
              </div>
            </div>

            <div className="text-black w-full gap-2 flex-col   flex mt-3">
                <h1>Vencimento</h1>
                <input
                className="border h-13 px-2 rounded "
                type="date"></input>
              </div>

                 <div className="bg-red-400 w-34 *:0 py-4">
                  <BtnCadastrar  titulo="Salvar" />
                 </div>
          

         

          </div>
        </div>
      )}
    </>
  );
}