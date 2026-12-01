function App() {
    const appName = 'Mon carnet de note';

    return (
        <div className="app">
            <header>
                <h1>{appName}</h1>
                <p>Organisez vos idées avec React</p>
            </header>
            <main>
                <p>Aucune note pour l'instant.</p>
            </main>
        </div>
    );
}

export default App;
