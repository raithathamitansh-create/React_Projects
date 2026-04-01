
import {useEffect,useState} from 'react'



function Timer({ id,fxn }) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    console.log(`Timers ${id} started`);

    const interval = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => {
      console.log(`Timer ${id} stopped`);
      clearInterval(interval);
    };
  }, [id]);

  return (
    <div>
      Timer {id+1}: {seconds} seconds
      <button onClick={()=>fxn(id)}>Remove Timer</button>
    </div>
  );
}

export default Timer;

