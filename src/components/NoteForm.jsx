import { useState } from 'react';

const CATEGORIES = ['Personnel', 'Travail', 'Études', 'Idées'];

function NoteForm({ onAdd }) {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [category, setCategory] = useState(CATEGORIES[0]);
    const [error, setError] = useState('');

    function handleSubmit(event) {
        event.preventDefault();

        if (title.trim() === '' || content.trim() === '') {
            setError('Le titre et le contenu sont obligatoires.');
            return;
        }

        onAdd({ title: title.trim(), content: content.trim(), category });

        setTitle('');
        setContent('');
        setCategory(CATEGORIES[0]);
        setError('');
    }

    return (
        <form onSubmit={handleSubmit} noValidate>
            <h2>Ajouter une note</h2>
            <p>Les champs marqués d'un astérisque (*) sont obligatoires.</p>
            <label htmlFor="titre">Titre *</label>
            <input
                id="titre"
                type="text"
                value={title}
                required
                onChange={(event) => setTitle(event.target.value)}
                aria-invalid={title.trim() === '' && error !== ''}
                aria-describedby={error ? 'error' : undefined}
            />
            <label htmlFor="contenu">Contenu *</label>
            <textarea
                id="contenu"
                rows="3"
                value={content}
                required
                onChange={(event) => setContent(event.target.value)}
                aria-invalid={content.trim() === '' && error !== ''}
                aria-describedby={error ? 'error' : undefined}
            />
            <label htmlFor="categorie">Catégorie</label>
            <select
                id="categorie"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
            >
                {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                        {cat}
                    </option>
                ))}
            </select>

            {error && (
                <p id="error" role="alert">
                    {error}
                </p>
            )}

            <button type="submit">Ajouter la note</button>
        </form>
    );
}

export default NoteForm;
