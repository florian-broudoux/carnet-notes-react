function NoteCard({ note }) {
    const { title, content, category } = note;
    return (
        <article>
            <p>{category}</p>
            <h3>{title}</h3>
            <p>{content}</p>
        </article>
    );
}

export default NoteCard;
