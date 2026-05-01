import "./Warning.css";

function Warning(proms) {
  return (
    <>
    <h2>Eliminar registro</h2>
          <p>¿Estás seguro de que deseas eliminar este registro?</p>
          <div className="flex modal_buttonContainer">
            <button 
              className="button btn-secondary" 
              onClick={() => {
                proms.setIsOpen();
              }}>
                Cancelar
            </button>
            <button 
              className="button btn-danger" 
              onClick={() => {
                proms.delete(proms.id)
                proms.setIsOpen();
                location.reload();
              }}>
                Eliminar
            </button>
          </div>
    </>
  );
}

export default Warning;