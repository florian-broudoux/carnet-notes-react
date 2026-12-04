import styles from './NoteCard.module.css';

function NoteCard({ note, onDelete, onToggleImportant }) {
    const { id, title, content, category, important, date } = note;

    // La classe .important s'ajoute seulement si la note est importante
    const cardClassName = important ? `${styles.card} ${styles.important}` : styles.card;

    const dateFr = new Date(date).toLocaleDateString('fr-FR');

    return (
        <article className={cardClassName}>
            <p className={styles.category}>{category}</p>
            <h3 className={styles.title}>{title}</h3>
            {/* Rendu conditionnel : le badge n'apparaît que pour une note importante */}
            {important && <p className={styles.badge}>⭐ Importante</p>}
            <p className={styles.content}>{content}</p>
            <time className={styles.date} dateTime={date}>
                {dateFr}
            </time>
            <div className={styles.actions}>
                <button
                    type="button"
                    className={styles.starButton}
                    onClick={() => onToggleImportant(id)}
                    aria-pressed={important}
                    aria-label={`Marquer « ${title} » comme importante`}
                >
                    {important ? '★' : '☆'}
                </button>
                <button
                    type="button"
                    className={styles.deleteButton}
                    onClick={() => onDelete(id)}
                    aria-label={`Supprimer la note « ${title} »`}
                >
                    Supprimer
                </button>
            </div>
        </article>
    );
}

export default NoteCard;
