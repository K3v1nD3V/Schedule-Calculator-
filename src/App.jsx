import { useState, useEffect } from 'react'
// import CreateWorker from './components/CreateWorker/CreateWorker';
import ListWorkers from "./components/ListWorkers/ListWorkers" ;
import WeekSchedule from "./components/WeekSchedule/WeekSchedule" ;
import './App.css'
import Api from './api/apiCalculadoraHoras'

function App() {
  const [workers, setWorkers] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [id, setId] = useState(0);

  // localStorage.setItem(itemName, JSON.stringify(initialValue));
  function setIsOpenModal() {
    setIsOpen(!isOpen)
    document.body.classList.toggle('modal-open');
  }

  useEffect(() => {
    Api.get('schedule').then((schedule) => setSchedules(schedule[0].weeks));
    Api.get('workers').then((workers) => {
      setWorkers(workers);
      console.log(workers);
      
      //guardamos los workers en el localStorage
      // localStorage.setItem('workers', JSON.stringify(workers));
    });
  }, []);
  return (
    <>
      <div className='
        workersContainer 
        container
        flex
      '>
        {/* <CreateWorker
          post = {(data) => Api.post('workers', data)}
        /> */}
        <ListWorkers
          workers = {workers}
          getById = {(id) => Api.getById(`workers`, id)}
          delete = {(id) => Api.del('workers', id)}
          post = {(data) => Api.post('workers', data)}
          update = {(id,data) => Api.update('workers', id, data )}
          setIsOpen = {setIsOpenModal}
          isOpen = {isOpen}
          id = {id}
          setId = {setId}
        />
      </div>
      <main className='schedulesContainer container flex'>
        {
          schedules.map((schedule) => (            
            <WeekSchedule
              key = {schedule._id}
              number = {schedule.number}
              days = {schedule.days}
              workers = {workers}
              getById = {(id) => Api.getById('workers', id)}
            />
          )
          )
        }
      </main>
    </>
  )
}

export default App
