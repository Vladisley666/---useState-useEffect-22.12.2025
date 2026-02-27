import ClickCounter from './components/ClickCounter';
import QuickNote from './components/QuickNote';
import DogGenerator from './components/DogGenerator';

function App() {
    return (
        <div style={{ padding: '20px' }}>
            <h1>Домашнє завдання по React</h1>
            <ClickCounter />
            <QuickNote />
            <DogGenerator />
        </div>
    );
}

export default App;