import { Link } from "react-router-dom";

export default function FAB() {
  return (
    <div
      style={{
        position: "sticky",
        bottom: "32px",
        display: "flex",
        justifyContent: "flex-end",
        marginTop: "32px",
        zIndex: 10
      }}
    >
      <Link
        to="/new"
        aria-label="Lançar atividade"
        style={{
          width: "56px",
          height: "56px",
          borderRadius: "50%",
          backgroundColor: "#F7C948",
          color: "#000",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "32px",
          textDecoration: "none",
          boxShadow: "0 6px 16px rgba(0, 0, 0, 0.25)",
          cursor: "pointer"
        }}
      >
        +
      </Link>
    </div>
  );
}