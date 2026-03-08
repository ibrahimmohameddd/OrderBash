import { useRef} from 'react';

function App2() {
    const inputRef = useRef(null);
   
    const handleClick = () => {
        inputRef.current += 1;
    
        console.log(inputRef.current);
    };

    return (
        <div>
            <button ref={inputRef} onClick={handleClick}>Increment</button>
        </div>
    );
}

export default App2;
