import React, {useState} from "react";
import {
  Main,
  Timeline,
  Expertise,
  Project,
  Credentials,
  Contact,
  Navigation,
  Footer,
} from "./components";
import './index.scss';

function App() {
    const [mode, setMode] = useState<string>('dark');

    const handleModeChange = () => {
        if (mode === 'dark') {
            setMode('light');
        } else {
            setMode('dark');
        }
    }

    return (
    <div className={`main-container ${mode === 'dark' ? 'dark-mode' : 'light-mode'}`}>
        <Navigation parentToChild={{mode}} modeChange={handleModeChange}/>
        <main>
            <Main/>
            <Timeline/>
            <Project/>
            <Expertise/>
            <Credentials/>
            <Contact/>
        </main>
        <Footer />
    </div>
    );
}

export default App;