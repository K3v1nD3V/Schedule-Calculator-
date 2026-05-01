import { useState, useEffect } from 'react';
import "./FormWorker.css";

const FormWorker = (proms) => {
  const [name, setName] = useState('');
  const [type, setType] = useState('full');
  const [usedHours, setUsedHours] = useState(0)

  useEffect(() => {
    if (proms.getById) {
      proms.getById(proms.id).then((res) => {
        setName(res.name);
        setType(res.type);
        setUsedHours(res.usedHours);
      });
    }
  }, [proms]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (proms.id) {
      // Actualizar registro existente
      proms.action(proms.id,{name, type, usedHours});
      proms.setIsOpen()
      location.reload()
    } else {
        // Crear nuevo registro
        proms.action({ name, type, usedHours });
        proms.setIsOpen()
        location.reload()
    }
  };

  return (
    <div className="createWorker">
      <form className="createWorker_form" onSubmit={handleSubmit}>
        <div className="createWorker_form_inputs flex">
          <div className="createWorker_form_field flex">
            <label htmlFor="name">Nombre</label>
            <input 
              id="name" 
              type="text" 
              name="name" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              required></input>
          </div>
          
          <div className="createWorker_form_field flex">
            <label htmlFor="type">Tipo</label> 
            <select name="type" id="type" value={type} onChange={(e) => setType(e.target.value)}>
              <option value="full">Full</option>
              <option value="part">Part</option>
            </select>
          </div>
        </div>
        <div className="createWorker_form_buttons flex">
          <button
            type="button"
            className="createWorker_form_button button-cancel button"
            onClick={() => proms.setIsOpen()}
          >
            Cancelar
          </button>

          <button 
            type="submit"
            className="createWorker_form_button button"
          >
            {proms.buttonText}
          </button>
        </div>
      </form>
    </div>
  );
};

export default FormWorker;