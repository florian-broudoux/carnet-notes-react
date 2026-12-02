function NoteCard({ note }) {
    const { title, content, category, important } = note;
    return (
        <article>
            <p>{category}</p>
            <h3>{title}</h3>
            {important && <p>⭐ Importante</p>}
            <p>{content}</p>
        </article>
    );
}

export default NoteCard;
