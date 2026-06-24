export default function SideMenu({
    isOpen,
    onClose,
    onSelectCity,
    favorites,
    onRemoveFavorite,
}) {
    return (
        <>
            <div
                onClick={onClose}
                style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    backgroundColor: "rgba(0, 0, 0, 0.4)",
                    opacity: isOpen ? 1 : 0,
                    visibility: isOpen ? "visible" : "hidden",
                    transition: "all 0.3s ease",
                    zIndex: 10,
                }}
            />

            <div
                style={{
                    position: "absolute",
                    top: 0,
                    left: isOpen ? "0" : "-350px",
                    width: "300px",
                    height: "100%",
                    zIndex: 11,
                    background: "rgba(20, 20, 20, 0.4)",
                    backdropFilter: "blur(16px)",
                    WebkitBackdropFilter: "blur(16px)",
                    borderRight: "1px solid rgba(255, 255, 255, 0.1)",
                    padding: "32px",
                    color: "white",
                    fontFamily: "system-ui, -apple-system, sans-serif",
                    transition:
                        "left 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.1)",
                    boxShadow: isOpen ? "10px 0 30px rgba(0,0,0,0.5)" : "none",
                }}
            >
                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "32px",
                    }}
                >
                    <h2
                        style={{
                            margin: 0,
                            fontWeight: "300",
                            letterSpacing: "1px",
                        }}
                    >
                        Мои города
                    </h2>
                    <button
                        onClick={onClose}
                        style={{
                            background: "transparent",
                            border: "none",
                            color: "white",
                            fontSize: "24px",
                            cursor: "pointer",
                            opacity: 0.7,
                        }}
                    >
                        ✕
                    </button>
                </div>

                <div
                    style={{
                        marginBottom: "24px",
                        fontSize: "14px",
                        opacity: 0.5,
                        textTransform: "uppercase",
                        letterSpacing: "2px",
                    }}
                >
                    Избранное
                </div>

                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "12px",
                    }}
                >
                    {favorites.length === 0 ? (
                        <div
                            style={{
                                opacity: 0.5,
                                fontSize: "14px",
                                lineHeight: "1.5",
                                textAlign: "center",
                                marginTop: "20px",
                            }}
                        >
                            Список пуст.
                            <br />
                            Нажмите 🤍 на главном экране, чтобы добавить город.
                        </div>
                    ) : (
                        favorites.map((favCity) => (
                            <div
                                key={favCity}
                                style={{ display: "flex", gap: "8px" }}
                            >
                                <button
                                    onClick={() => {
                                        onSelectCity(favCity);
                                        onClose();
                                    }}
                                    style={{
                                        flex: 1,
                                        background: "rgba(255, 255, 255, 0.05)",
                                        border: "1px solid rgba(255, 255, 255, 0.1)",
                                        borderRadius: "8px",
                                        padding: "12px 16px",
                                        color: "white",
                                        fontSize: "16px",
                                        textAlign: "left",
                                        cursor: "pointer",
                                        transition: "all 0.2s ease",
                                    }}
                                    onMouseOver={(e) => {
                                        e.target.style.background =
                                            "rgba(255, 255, 255, 0.15)";
                                        e.target.style.transform =
                                            "translateX(5px)";
                                    }}
                                    onMouseOut={(e) => {
                                        e.target.style.background =
                                            "rgba(255, 255, 255, 0.05)";
                                        e.target.style.transform =
                                            "translateX(0)";
                                    }}
                                >
                                    {favCity}
                                </button>

                                <button
                                    onClick={() => onRemoveFavorite(favCity)}
                                    style={{
                                        background: "rgba(255, 50, 50, 0.1)",
                                        border: "1px solid rgba(255, 50, 50, 0.3)",
                                        borderRadius: "8px",
                                        color: "white",
                                        padding: "0 12px",
                                        cursor: "pointer",
                                        transition: "background 0.2s",
                                    }}
                                    onMouseOver={(e) =>
                                        (e.target.style.background =
                                            "rgba(255, 50, 50, 0.3)")
                                    }
                                    onMouseOut={(e) =>
                                        (e.target.style.background =
                                            "rgba(255, 50, 50, 0.1)")
                                    }
                                    title="Удалить"
                                >
                                    ✕
                                </button>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </>
    );
}
