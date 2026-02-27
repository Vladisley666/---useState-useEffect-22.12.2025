import ClickCounter from './components/ClickCounter';
import QuickNote from './components/QuickNote';

function App() {
    return (
        <div style={{ padding: '20px' }}>
            <h1>Домашнее задание по React</h1>
            <ClickCounter />
            <QuickNote />
        </div>
    );
}

export default App;