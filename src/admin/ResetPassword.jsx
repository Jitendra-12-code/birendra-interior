
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

function ResetPassword() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const token = searchParams.get("token");

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleReset = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        if (!token) {
            setError("Invalid or missing reset link.");
            return;
        }

        if (password.length < 8) {
            setError("Password must contain at least 8 characters.");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        setLoading(true);

        try {
            const response = await fetch(
                "https://birendra-interior.onrender.com/api/admin/reset-password",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        token,
                        newPassword: password
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Password reset failed.");
            }

            setMessage(data.message);
            setPassword("");
            setConfirmPassword("");

        } catch (error) {
            setError(error.message || "Unable to connect to server.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.page}>
            <form onSubmit={handleReset} style={styles.form}>
                <h2 style={styles.heading}>Reset Password</h2>

                <p style={styles.description}>
                    Create a new password for your admin account.
                </p>

                <input
                    type={showPassword ? "text" : "password"}
                    placeholder="New Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={8}
                    style={styles.input}
                />

                <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Confirm New Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    minLength={8}
                    style={styles.input}
                />

                <label style={styles.showPassword}>
                    <input
                        type="checkbox"
                        checked={showPassword}
                        onChange={(e) => setShowPassword(e.target.checked)}
                    />
                    Show Password
                </label>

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
                    {loading ? "Updating..." : "Update Password"}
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
        fontSize: "14px"
    },

    input: {
        width: "100%",
        padding: "13px",
        margin: "10px 0",
        boxSizing: "border-box",
        border: "1px solid #d4af37",
        borderRadius: "6px",
        outline: "none"
    },

    showPassword: {
        display: "flex",
        alignItems: "center",
        gap: "8px",
        fontSize: "14px",
        color: "#555",
        margin: "8px 0 15px"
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

export default ResetPassword;
