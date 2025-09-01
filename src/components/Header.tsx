

const Header = () => {
    const headerStyle: React.CSSProperties = {
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: "4em", // 60px
        backgroundColor: "#1f2937", // gray
        color: "white",
        display: "flex",
        alignItems: "center",
        padding: "0 1rem",
        zIndex: 1000,
    };

    return (
        <header style={headerStyle}>
            <h1 style={{ fontSize: "2em" }}>Dota Timers</h1>
        </header>
    );
}

export default Header;