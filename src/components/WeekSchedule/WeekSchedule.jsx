import React from 'react';
import './WeekSchedule.css';

function weekSchudule(proms) {
    // const [time, setTime] = React.useState(0);
    const setHorario = (dayIndex, workerIndex, time, target) => {    
        console.log(proms.days[dayIndex].workers[workerIndex][time]);
        
        proms.days[dayIndex].workers[workerIndex][time] = target.value;                                              
  
        console.log(proms.days[dayIndex].workers[workerIndex][time]);
    }
    return (
        <div className="weekSchedule">
            <div className='weekSchedule_header flex'>
                <h2>{`Semana ${proms.number}`}</h2>
                <span className='total'>123</span>
            </div>
            <div className='weekSchedule_container flex'>
                {
                    proms.days.map((day, dayIndex) => (
                        <div key={day._id} className="daySchedule">
                            <div className='daySchedule_header'>
                                <h3>{day.day}</h3>
                                <div className='daySchedule_header_content flex'>
                                    <h4>Total de horas: </h4>
                                    <span className='total'>32</span>
                                </div>
                            </div>
                            {!day.workers.length ? (
              <div className="daySchedule_body">
                <button className="daySchedule_body_button button">Insertar</button>
              </div>
            ) : (
                proms.workers && proms.workers.length > 0 ? (
                day.workers.map((workerSheduleInfo, workerIndex) => {
                  const worker = proms.workers.find((w) => w._id === workerSheduleInfo.workerId);
                  return (
                    <div key={worker._id} className="daySchedule_body_workerLine">
                      <p>{worker.name}</p>
                      <div className="workerLine_time">
                        <input
                          type="time"
                          onChange={(e) => setHorario(dayIndex, workerIndex, "startTime", e.target)}
                          value={workerSheduleInfo.startTime}
                        />
                        <input 
                            type="time" 
                            onChange={(e) => setHorario(dayIndex, workerIndex, "endTime", e.target)}
                            value={workerSheduleInfo.endTime} 
                        />
                      </div>
                    </div>
                  );
                })
              ) : (
                <div>Cargando trabajadores...</div>
              )
            )}
                            
                        </div>
                    ))
                } 
            </div>
        </div>
    )
}

export default weekSchudule;