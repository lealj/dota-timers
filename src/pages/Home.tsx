import Header from '../components/Header';
import LineTimer from '../components/LineTimer';
import TimerDefs from '../components/TimerDefs';
import { useState } from "react";

const Home = () => {
  const [activeAlarms, setActiveAlarms] = useState<Record<string, boolean>>({});

  return (
    <>
      <main>
        <h1>Welcome to Dota Timers</h1>
        <p>This is the home page of your app.</p>
      </main>
      <Header />
      <LineTimer activeAlarms={activeAlarms} />
      <TimerDefs activeAlarms={activeAlarms} setActiveAlarms={setActiveAlarms} />
    </>
  );
};

export default Home;