function Header({ title, subtitle = 'Organisez vos idées avec React' }) {
    return (
        <div>
            <h1>{title}</h1>
            <p>{subtitle}</p>
        </div>
    );
}

export default Header;
