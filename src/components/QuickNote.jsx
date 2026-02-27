import { useRef } from 'react';

const QuickNote = () => {
    const textareaRef = useRef(null);

    const handleSave = () => {
        const text = textareaRef.current.value;
        console.log("Сохранённая заметка:", text);
    };

    return (
        <div style={{
            margin: '20px',
            padding: '10px',
            border: '2px solid green',
            borderRadius: '8px'
        }}>
            <h2>QuickNote (Uncontrolled)</h2>
            <textarea
                ref={textareaRef}
                rows="4"
                cols="50"
                placeholder="Введите вашу заметку..."
                style={{
                    display: 'block',
                    marginBottom: '10px',
                    padding: '8px',
                    width: '100%',
                    maxWidth: '400px'
                }}
            />
            <button onClick={handleSave}>
                Сохранить в консоль
            </button>
        </div>
    );
};

export default QuickNote;