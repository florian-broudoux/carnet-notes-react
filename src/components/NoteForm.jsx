import { useState } from 'react';
import styles from './NoteForm.module.css';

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
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <h2 className={styles.title}>Ajouter une note</h2>
            <p className={styles.hint}>Les champs marqués d'un astérisque (*) sont obligatoires.</p>

            <div className={styles.field}>
                <label htmlFor="note-title">Titre *</label>
                <input
                    id="note-title"
                    type="text"
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    required
                    aria-invalid={error !== '' && title.trim() === ''}
                    aria-describedby={error ? 'note-error' : undefined}
                />
            </div>

            <div className={styles.field}>
                <label htmlFor="note-content">Contenu *</label>
                <textarea
                    id="note-content"
                    rows="3"
                    value={content}
                    onChange={(event) => setContent(event.target.value)}
                    required
                    aria-invalid={error !== '' && content.trim() === ''}
                    aria-describedby={error ? 'note-error' : undefined}
                />
            </div>

            <div className={styles.field}>
                <label htmlFor="note-category">Catégorie</label>
                <select
                    id="note-category"
                    value={category}
                    onChange={(event) => setCategory(event.target.value)}
                >
                    {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                            {cat}
                        </option>
                    ))}
                </select>
            </div>

            {error && (
                <p id="note-error" role="alert" className={styles.error}>
                    {error}
                </p>
            )}

            <button type="submit" className={styles.submitButton}>
                Ajouter la note
            </button>
        </form>
    );
}

export default NoteForm;
