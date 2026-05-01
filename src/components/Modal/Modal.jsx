import ReactDOM from 'react-dom';
import './Modal.css';

function Modal(proms){
  return ReactDOM.createPortal(
    <div className="modal">
      <div className="modal-content">
        {proms.children}
      </div>
    </div>,
    document.body
  );
};

export default Modal;