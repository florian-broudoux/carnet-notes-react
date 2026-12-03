function NoteCard({ note, onDelete, onToggleImportant }) {
    const { title, content, category, important, id } = note;
    return (
        <article>
            <p>{category}</p>
            <h3>{title}</h3>
            {important && <p>⭐ Importante</p>}
            <p>{content}</p>
            <button
                type="button"
                onClick={() => onToggleImportant(id)}
                aria-label={`Marquer ${title} comme importante`}
                aria-pressed={important}
            >
                {important ? '★' : '☆'}
            </button>
            <button
                type="button"
                onClick={() => onDelete(id)}
                aria-label={`Supprimer la note ${title}`}
            >
                Supprimer
            </button>
        </article>
    );
}

export default NoteCard;
