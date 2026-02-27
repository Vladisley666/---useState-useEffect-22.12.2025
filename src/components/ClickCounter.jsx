import { useState } from 'react';

const ClickCounter = () => {
    const [count, setCount] = useState(0);

    console.log("Render Counter"); // Будет показывать каждый рендер

    const handleClick = () => {
        setCount(count + 1);
    };

    return (
        <div style={{
            margin: '20px',
            padding: '10px',
            border: '2px solid blue',
            borderRadius: '8px'
        }}>
            <h2>ClickCounter</h2>
            <p>Количество кликов: <strong>{count}</strong></p>
            <button onClick={handleClick}>
                Нажми меня
            </button>
        </div>
    );
};

export default ClickCounter;