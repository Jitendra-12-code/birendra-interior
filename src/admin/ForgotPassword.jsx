
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function ForgotPassword() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");
        setLoading(true);

        try {
            const response = await fetch(
                "https://birendra-interior.onrender.com/api/admin/forgot-password",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ email })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Request failed");
            }

            setMessage(data.message);

        } catch (error) {
            setError(error.message || "Unable to connect to server.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.page}>
            <form onSubmit={handleSubmit} style={styles.form}>
                <h2 style={styles.heading}>Forgot Password?</h2>

                <p style={styles.description}>
                    Enter your admin email address to request a password reset link.
                </p>

                <input
                    type="email"
                    placeholder="Admin Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    style={styles.input}
                />

                {message && (
                    <p style={styles.success}>{message}</p>
                )}

                {error && (
                    <p style={styles.error}>{error}</p>
                )}

                <button
                    type="submit"
                    disabled={loading}
                    style={styles.button}
                >
                    {loading ? "Sending..." : "Send Reset Link"}
                </button>

                <button
                    type="button"
                    onClick={() => navigate("/admin")}
                    style={styles.backButton}
                >
                    Back to Login
                </button>
            </form>
        </div>
    );
}

const styles = {
    page: {
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f4f4f4",
        padding: "20px"
    },
form: {
    width: "100%",
    maxWidth: "400px",
    padding: "35px",
    background: "#fff",
    borderRadius: "12px",
    border: "2px solid transparent",
    backgroundImage:
        "linear-gradient(#fff, #fff), linear-gradient(135deg, #d4af37, #171717, #d4af37)",
    backgroundOrigin: "border-box",
    backgroundClip: "padding-box, border-box",
    boxShadow: "0 8px 30px rgba(0,0,0,0.12)",
    animation: "loginGlow 3s ease-in-out infinite"
},

    heading: {
        textAlign: "center",
        color: "#171717"
    },

    description: {
        textAlign: "center",
        color: "#777",
        fontSize: "14px",
        lineHeight: "1.6"
    },

    input: {
        width: "100%",
        padding: "13px",
        margin: "15px 0",
        boxSizing: "border-box",
        border: "1px solid #d4af37",
        borderRadius: "6px",
        outline: "none"
    },

    button: {
        width: "100%",
        padding: "13px",
        marginTop: "10px",
        background: "#171717",
        color: "#fff",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer"
    },

    backButton: {
        width: "100%",
        padding: "12px",
        marginTop: "10px",
        background: "transparent",
        color: "#b08d26",
        border: "none",
        cursor: "pointer"
    },

    success: {
        color: "green",
        fontSize: "13px"
    },

    error: {
        color: "red",
        fontSize: "13px"
    }
};

export default ForgotPassword;
