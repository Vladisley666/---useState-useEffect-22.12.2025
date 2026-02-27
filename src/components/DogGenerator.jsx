import { useState, useEffect } from 'react';

const DogGenerator = () => {
    const [dogImage, setDogImage] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [count, setCount] = useState(0);

    const fetchDog = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch('https://dog.ceo/api/breeds/image/random');
            if (!response.ok) throw new Error('Помилка завантаження');
            const data = await response.json();
            setDogImage(data.message);
            setCount(prev => prev + 1);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDog();
    }, []);

    useEffect(() => {
        document.title = `Побачено песиків: ${count}`;
    }, [count]);

    return (
        <div style={{
            margin: '20px',
            padding: '20px',
            border: '2px solid orange',
            borderRadius: '8px',
            textAlign: 'center'
        }}>
            <h2>🐕 Генератор Собачок-Втішак</h2>
            <p>Переглянуто песиків: <strong>{count}</strong></p>

            <div style={{ minHeight: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {loading && <p>Завантаження...</p>}
                {error && <p style={{ color: 'red' }}>Помилка: {error}</p>}
                {dogImage && !loading && (
                    <img
                        src={dogImage}
                        alt="Випадковий песик"
                        style={{ maxWidth: '100%', maxHeight: '400px', borderRadius: '8px' }}
                    />
                )}
            </div>

            <button
                onClick={fetchDog}
                disabled={loading}
                style={{
                    padding: '10px 20px',
                    fontSize: '16px',
                    marginTop: '15px',
                    cursor: loading ? 'wait' : 'pointer'
                }}
            >
                {loading ? 'Завантажується...' : 'Хочу ще!'}
            </button>
        </div>
    );
};

export default DogGenerator;