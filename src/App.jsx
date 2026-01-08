import React from 'react';
import Facade from './components/Facade';
import FloorPlan from './components/FloorPlan';
import AboutMe from './components/AboutMe';
import LivingRoom from './components/LivingRoom';
import Kitchen from './components/Kitchen';
import WorkDesk from './components/WorkDesk';
import Bedroom from './components/Bedroom';
import ArtCorner from './components/ArtCorner';
import Washroom from './components/Washroom';
import Window from './components/Window';

function App() {
    return (
        <main className="w-full overflow-hidden">
            <Facade />
            <FloorPlan />
            <AboutMe />
            <LivingRoom />
            <Kitchen />
            <WorkDesk />
            <Bedroom />
            <ArtCorner />
            <Washroom />
            <Window />
        </main>
    );
}

export default App;
