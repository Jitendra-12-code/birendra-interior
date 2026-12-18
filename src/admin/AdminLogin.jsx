
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

function AdminLogin() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const resetToken = searchParams.get("token");

    const [view, setView] = useState(
        resetToken ? "reset" : "login"
    );

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const changeView = (newView) => {
        setView(newView);
        setMessage("");
        setError("");
        setPassword("");
        setConfirmPassword("");
        setShowPassword(false);
    };

    // Admin Login
    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setMessage("");
        setLoading(true);

        try {
            const response = await fetch(
                "https://birendra-interior.onrender.com/api/admin/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ email, password })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Login failed");
            }

            sessionStorage.setItem("adminToken", data.token);
            navigate("/admin/dashboard");

        } catch (err) {
            setError(err.message || "Unable to connect to server.");
        } finally {
            setLoading(false);
        }
    };

    // Forgot Password
    const handleForgotPassword = async (e) => {
        e.preventDefault();
        setError("");
        setMessage("");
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

        } catch (err) {
            setError(err.message || "Unable to connect to server.");
        } finally {
            setLoading(false);
        }
    };

    // Reset Password
    const handleResetPassword = async (e) => {
        e.preventDefault();
        setError("");
        setMessage("");

        if (!resetToken) {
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
                        token: resetToken,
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

        } catch (err) {
            setError(err.message || "Unable to connect to server.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.page}>
            <form
                onSubmit={
                    view === "login"
                        ? handleLogin
                        : view === "forgot"
                            ? handleForgotPassword
                            : handleResetPassword
                }
                style={styles.form}
            >
                <div style={styles.heading}>
                    <h2 style={styles.brandTitle}>Birendra Interior</h2>

                    <p style={styles.loginTitle}>
                        {view === "login"
                            ? "Admin Login"
                            : view === "forgot"
                                ? "Forgot Password?"
                                : "Reset Password"}
                    </p>
                </div>

                {view === "login" && (
                    <>
                        <input
                            type="email"
                            placeholder="Admin Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            style={styles.input}
                        />

                        <div style={styles.passwordWrapper}>
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                style={styles.passwordInput}
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                style={styles.eyeButton}
                            >
                                <svg
                                width="21"
                                height="21"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                  >
    {showPassword ? (
        <>
            <path d="M3 3l18 18" />
            <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
            <path d="M9.9 5.2A11 11 0 0 1 12 5c6 0 10 7 10 7a15 15 0 0 1-3 3.8" />
            <path d="M6.6 6.6A15 15 0 0 0 2 12s3.5 7 10 7a10 10 0 0 0 4-.8" />
        </>
    ) : (
        <>
            <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
            <circle cx="12" cy="12" r="3" />
        </>
    )}
</svg>
                            </button>
                        </div>

                        <div style={styles.forgotRow}>
                            <button
                                type="button"
                                onClick={() => changeView("forgot")}
                                style={styles.linkButton}
                            >
                                Forgot Password?
                            </button>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            style={styles.button}
                        >
                            {loading ? "Logging in..." : "Login"}
                        </button>
                    </>
                )}

                {view === "forgot" && (
                    <>
                        <p style={styles.description}>
                            Enter your admin email to request a secure password reset link.
                        </p>

                        <input
                            type="email"
                            placeholder="Admin Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            style={styles.input}
                        />

                        <button
                            type="submit"
                            disabled={loading}
                            style={styles.button}
                        >
                            {loading ? "Sending..." : "Send Reset Link"}
                        </button>

                        <button
                            type="button"
                            onClick={() => changeView("login")}
                            style={styles.backButton}
                        >
                            Back to Login
                        </button>
                    </>
                )}

                {view === "reset" && (
                    <>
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
                    </>
                )}

                {message && <p style={styles.success}>{message}</p>}
                {error && <p style={styles.error}>{error}</p>}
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
        marginBottom: "25px"
    },

    brandTitle: {
        color: "#171717",
        fontSize: "27px",
        margin: "0 0 10px",
        animation: "brandBounce 2s ease-in-out infinite"
    },

    loginTitle: {
        color: "#b08d26",
        fontSize: "16px",
        fontWeight: "600",
        margin: "0",
        animation: "loginLight 2s ease-in-out infinite"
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
        margin: "10px 0",
        boxSizing: "border-box",
        border: "1px solid #d4af37",
        borderRadius: "6px",
        outline: "none",
        transition: "all 0.3s ease",
        boxShadow: "0 0 5px rgba(212, 175, 55, 0.15)"
    },

    passwordWrapper: {
        position: "relative",
        width: "100%"
    },

    passwordInput: {
        width: "100%",
        padding: "13px 65px 13px 13px",
        margin: "10px 0",
        boxSizing: "border-box",
        border: "1px solid #d4af37",
        borderRadius: "6px",
        outline: "none",
        transition: "all 0.3s ease",
        boxShadow: "0 0 5px rgba(212, 175, 55, 0.15)"
    },

    eyeButton: {
        position: "absolute",
        right: "10px",
        top: "50%",
        transform: "translateY(-50%)",
        border: "none",
        background: "transparent",
        color: "#b08d26",
        cursor: "pointer",
        padding: "5px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"

    },

    forgotRow: {
        textAlign: "right",
        marginTop: "5px"
    },

    linkButton: {
        background: "none",
        border: "none",
        color: "#b08d26",
        cursor: "pointer",
        fontWeight: "600"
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
        marginTop: "15px",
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
        fontSize: "13px",
        textAlign: "center",
        lineHeight: "1.5"
    },

    error: {
        color: "red",
        fontSize: "13px",
        textAlign: "center",
        lineHeight: "1.5"
    }
};

export default AdminLogin;
