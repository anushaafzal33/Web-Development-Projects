import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Home() {
  const [title, setTitle] = useState("");
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

 // const token = localStorage.getItem("token");
 const token = localStorage.getItem("token")?.trim();
  const loggedInUser = localStorage.getItem("loggedInUser");

 const fetchTodos = async () => {
  try {
    setLoading(true);
    const res = await axios.get("http://localhost:8080/todos", {
      headers: { Authorization: token }
    });

    console.log("Full response:", res.data);

    if (Array.isArray(res.data)) {
      setTodos(res.data);
    } else if (res.data.data) {
      setTodos(res.data.data);
    } else {
      setTodos([]);
    }

  } catch (err) {
    console.error(err);
  } finally {
    setLoading(false);
  }
};

  const addTodo = async () => {
    if (!title.trim()) {
      toast.error("Please enter a todo");
      return;
    }
    try {
      console.log("Adding todo:", title);
      console.log("Token:", token);
      const response = await axios.post("http://localhost:8080/todos", { title, isDone: false }, {
      headers: {
      Authorization: token
        }
    });
      console.log("Todo added:", response.data);
      setTitle("");
      setError("");
      toast.success("Todo added!");
      fetchTodos();
    } catch (err) {
      console.error("Add todo error:", err.response?.data || err.message);
      toast.error(err.response?.data?.message || "Failed to add todo");
      setError(err.response?.data?.message || "Failed to add todo");
    }
  };

  const deleteTodo = async (id) => {
    try {
      // 1. Get the token exactly when clicking delete
      const currentToken = localStorage.getItem("token")?.trim();
      
      // 2. Ensure the URL uses port 8080
      await axios.delete(`http://localhost:8080/todos/${id}`, {
        headers: { Authorization: currentToken }
      });
      
      toast.success("Todo deleted!");
      fetchTodos(); // Refresh the list
    } catch (err) {
      console.error("Delete error:", err);
      toast.error("Failed to delete todo");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("loggedInUser");
   // setIsAuthenticated(false);
    toast.success("Logged out!");
    navigate("/login");
  };

  const deleteAllTodos = async () => {
    if (window.confirm("Are you sure you want to delete all todos?")) {
      try {
        const currentToken = localStorage.getItem("token")?.trim();
        for (let todo of todos) {
          // 3. Ensure the URL uses port 8080 here too
          await axios.delete(`http://localhost:8080/todos/${todo._id}`, {
            headers: { Authorization: currentToken }
          });
        }
        toast.success("All todos deleted!");
        fetchTodos();
      } catch (err) {
        console.error("Delete all error:", err);
        toast.error("Failed to delete all todos");
      }
    }
  };

  useEffect(() => {
    if (!token) {
      navigate("/login");
    } else {
      fetchTodos();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, navigate]);

  return (
    <div style={styles.pageContainer}>
      {/* Full Width Header */}
      <div style={styles.fullHeader}>
        <h1 style={styles.title}>📝 My Task Manager</h1>
        <div style={styles.headerRight}>
          <p style={styles.welcome}>Welcome, <strong>{loggedInUser}</strong>!</p>
          <button onClick={handleLogout} style={styles.logoutBtn}>
            Logout
          </button>
        </div>
      </div>

      {/* Centered Content */}
      <div style={styles.centerContainer}>
        <div style={styles.todoCard}>
          {error && <p style={styles.error}>{error}</p>}

          {/* Input Section */}
          <div style={styles.inputWrapper}>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Add a new todo..."
              onKeyPress={(e) => e.key === "Enter" && addTodo()}
              style={styles.input}
            />
            <button onClick={addTodo} style={styles.addBtn}>
              + Add
            </button>
          </div>

          {/* Loading */}
          {loading && <p style={styles.loadingText}>Loading...</p>}

          {/* Todos List */}
          {todos.length === 0 ? (
            <p style={styles.emptyMsg}>No todos yet! Start adding one 🎯</p>
          ) : (
            <div style={styles.listContainer}>
              {todos.map((todo) => (
                <div key={todo._id} style={styles.todoItem}>
                  <span style={styles.todoText}>{todo.title}</span>
                  <button
                    onClick={() => deleteTodo(todo._id)}
                    style={styles.delBtn}
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Delete All Button */}
          {todos.length > 0 && (
            <button onClick={deleteAllTodos} style={styles.deleteAllBtn}>
              🗑️ Delete All Todos
            </button>
          )}
        </div>
      </div>

      <ToastContainer />
    </div>
  );
}

const styles = {
  pageContainer: {
    width: "100vw",
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    background: "#f8f9fa",
    margin: 0,
    padding: 0,
    overflow: "hidden",
    boxSizing: "border-box",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  fullHeader: {
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    padding: "clamp(20px, 5vw, 40px)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "20px",
    boxShadow: "0 4px 15px rgba(0, 0, 0, 0.2)",
  },
  title: {
    margin: 0,
    fontSize: "clamp(24px, 6vw, 40px)",
    fontWeight: "700",
  },
  headerRight: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    flexWrap: "wrap",
    justifyContent: "flex-end",
  },
  welcome: {
    margin: 0,
    fontSize: "clamp(12px, 3vw, 16px)",
    opacity: 0.95,
  },
  logoutBtn: {
    padding: "10px 22px",
    background: "#ff6b6b",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "clamp(12px, 2vw, 15px)",
    fontWeight: "600",
    transition: "all 0.3s ease",
  },
  centerContainer: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: "clamp(20px, 3vw, 30px)",
    overflow: "auto",
    paddingTop: "clamp(20px, 5vw, 50px)",
  },
  todoCard: {
    width: "100%",
    maxWidth: "700px",
    background: "white",
    borderRadius: "15px",
    boxShadow: "0 10px 40px rgba(0, 0, 0, 0.15)",
    padding: "clamp(20px, 5vw, 35px)",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    boxSizing: "border-box",
  },
  error: {
    background: "#ffe6e6",
    color: "#d32f2f",
    padding: "12px 15px",
    borderRadius: "8px",
    fontSize: "14px",
    borderLeft: "4px solid #d32f2f",
    margin: 0,
  },
  inputWrapper: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
  },
  input: {
    flex: "1 1 auto",
    padding: "clamp(12px, 2vw, 16px)",
    border: "2px solid #e0e0e0",
    borderRadius: "8px",
    fontSize: "clamp(14px, 3vw, 16px)",
    fontFamily: "inherit",
    minWidth: "150px",
    transition: "all 0.3s ease",
    boxSizing: "border-box",
  },
  addBtn: {
    padding: "clamp(12px, 2vw, 16px) clamp(15px, 3vw, 25px)",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "clamp(13px, 3vw, 16px)",
    fontWeight: "600",
    transition: "all 0.3s ease",
    whiteSpace: "nowrap",
    flexShrink: 0,
  },
  listContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    overflow: "auto",
    flex: 1,
    paddingRight: "10px",
    minHeight: "150px",
    maxHeight: "400px",
  },
  emptyMsg: {
    textAlign: "center",
    color: "#999",
    padding: "40px 20px",
    fontSize: "clamp(14px, 3vw, 18px)",
    margin: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  loadingText: {
    textAlign: "center",
    color: "#667eea",
    fontSize: "clamp(14px, 3vw, 16px)",
    fontWeight: "600",
    margin: 0,
  },
  todoItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "clamp(12px, 2vw, 16px)",
    background: "#ffffff",
    borderRadius: "8px",
    border: "2px solid #e0e0e0",
    transition: "all 0.3s ease",
    gap: "12px",
    minHeight: "55px",
    boxSizing: "border-box",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.08)",
  },
  todoText: {
    margin: 0,
    fontSize: "clamp(14px, 3vw, 17px)",
    color: "#333",
    flex: "1 1 auto",
    wordBreak: "break-word",
    fontWeight: "500",
  },
  delBtn: {
    padding: "10px 18px",
    background: "#ff4444",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "clamp(12px, 2vw, 14px)",
    fontWeight: "700",
    transition: "all 0.3s ease",
    whiteSpace: "nowrap",
    flexShrink: 0,
    minWidth: "80px",
    boxShadow: "0 2px 8px rgba(255, 68, 68, 0.3)",
  },
  deleteAllBtn: {
    width: "100%",
    padding: "clamp(10px, 2vw, 14px)",
    background: "#ff8787",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "clamp(13px, 3vw, 15px)",
    fontWeight: "600",
    marginTop: "10px",
    transition: "all 0.3s ease",
    boxSizing: "border-box",
  },
};

export default Home;