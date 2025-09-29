function Tambah({ onIncrement }) {
    return (
        <button onClick={onIncrement} className="tambah" aria-label="tambah satu">
            +1
        </button>
    );
}

function Kurang({ onDecrement }) {
    return (
        <button onClick={onDecrement} className="kurang" aria-label="kurangi satu">
            -1
        </button>
    );
}

function Counter() {
    const [count, setCount] = React.useState(0);

    const increment = () => setCount(c => c + 1);
    const decrement = () => setCount(c => c - 1);

    return (
        <div>
            <div
                className="count"
                style={{ fontSize: "48px", fontWeight: "bold", margin: "16px 0" }}
                aria-live="polite"
            >
                {count}
            </div>
            <div className="controls">
                <Kurang onDecrement={decrement} />
                <Tambah onIncrement={increment} />
            </div>
        </div>
    );
}

const rootElement = document.getElementById("root");
const root = ReactDOM.createRoot(rootElement);
root.render(<Counter />);
