import styles from './NoteCounter.module.css';

function NoteCounter({ notes }) {
    const total = notes.length;
    const importante = notes.filter((note) => note.important).length;

    return (
        <p className={styles.counter}>
            {total} note{total > 1 ? 's' : ''} • {importante} importante
            {importante > 1 ? 's' : ''}
        </p>
    );
}

export default NoteCounter;
