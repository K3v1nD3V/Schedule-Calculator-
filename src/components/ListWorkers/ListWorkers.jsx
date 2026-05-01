import { useState } from "react";
import "./ListWorkers.css";
import Modal from "../Modal/Modal";
import Warning from "./Warning/Warning";
import FormWorker from "./FormWorker/FormWorker";

function ListWorkers(proms) {
  const [modalAction, setModalAction] = useState(null);

  return (
    <>
      <div className="listWorkers">
        <table>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Tipo</th>
              <th>Horas usadas</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {
              proms.workers.map(worker => (
                <tr id={worker._id} key={worker._id}>
                  <td>{worker.name}</td>
                  <td>{worker.type}</td>
                  <td>{`${worker.usedHours} | 46`}</td>
                  <td>
                    
                    <button 
                      className="
                        listWorkers_editButton 
                        button
                        button-green
                      "
                      onClick={() => {
                        setModalAction('edit');
                        proms.setIsOpen();
                        proms.setId(worker._id);
                      }}  
                    >Editar</button>

                    <button 
                      className="
                        listWorkers_deleteButton 
                        button
                        button-red  
                      "
                      onClick={() => {
                        setModalAction('delete');
                        proms.setIsOpen();
                        proms.setId(worker._id);
                      }}  
                    >Eliminar</button>
                  </td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
      <button 
        className="
          button
          createButton
          button-green
        "
        onClick={() => {
          setModalAction('create');
          proms.setIsOpen();
        }}
      >Crear</button>
      {
        proms.isOpen && (
          <Modal>
            {modalAction === 'delete' ? (
              <Warning 
                setIsOpen = {proms.setIsOpen}
                delete = {(id) => proms.delete(id)}
                id = {proms.id}
              />
            ): modalAction === 'create' ? (
              <FormWorker 
                action = {(data) => proms.post(data)}
                setIsOpen = {proms.setIsOpen}
                buttonText = {'Crear'}
              />
            ) : (
              <FormWorker 
                action = {(id,data) => proms.update(id,data)}
                getById = {proms.getById}
                setIsOpen = {proms.setIsOpen}
                buttonText = {'Actualizar'}
                id = {proms.id}
              />
            )}
          </Modal>
        )
      }
    </>
  );
}

export default ListWorkers;