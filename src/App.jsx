import { useState } from 'react';
import Header from './components/Header';
import NoteList from './components/NoteList';

const INITIAL_NOTES = [
    {
        id: 1,
        title: 'Bienvenue dans mon carnet',
        content: 'Cette note est un exemple. Vous pourrez bientôt en ajouter et en supprimer.',
        category: 'Personnel',
        date: '2026-11-25T09:00:00.000Z',
        important: false,
    },
    {
        id: 2,
        title: 'Apprendre React',
        content: 'Composants, props, état, événements, formulaires : tout est là !',
        category: 'Études',
        date: '2026-11-25T10:30:00.000Z',
        important: true,
    },
    {
        id: 3,
        title: 'Idée de projet',
        content: 'Un gestionnaire de recettes pour mettre React en pratique.',
        category: 'Idées',
        date: '2026-11-26T14:00:00.000Z',
        important: false,
    },
];

function App() {
    const [notes, setNotes] = useState(INITIAL_NOTES);

    function handleAddSample() {
        const exemple = {
            id: Date.now(),
            title: "Note d'exemple",
            content: "Ajouter une note d'exemple",
            category: 'Personnel',
            date: new Date().toISOString(),
            important: false,
        };

        setNotes((prevNotes) => [exemple, ...prevNotes]);
    }

    function handleDelete(id) {
        setNotes((prevNotes) => prevNotes.filter((note) => note.id !== id));
    }

    function handleToggleImportant(id) {
        setNotes((prevNotes) =>
            prevNotes.map((note) =>
                note.id === id ? { ...note, important: !note.important } : note,
            ),
        );
    }

    const total = notes.length;
    const importante = notes.filter((note) => note.important).length;

    return (
        <div className="app">
            <Header title="Mon carnet de notes" />
            <main>
                <p>
                    {total} note{total > 1 ? 's' : ''} dans le carnet - {importante} importante
                    {importante > 1 ? 's' : ''}
                </p>
                <button type="button" onClick={handleAddSample}>
                    Ajouter une note d'exemple
                </button>
                <NoteList
                    notes={notes}
                    onDelete={handleDelete}
                    onToggleImportant={handleToggleImportant}
                />
            </main>
        </div>
    );
}

export default App;
