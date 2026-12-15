"""NEXORA Flask backend: product API and account registration."""
import sqlite3
from flask import Flask, jsonify, request, send_from_directory
from werkzeug.security import generate_password_hash
from database import get_connection, initialize_database

app = Flask(__name__, static_folder="../frontend", static_url_path="")
initialize_database()

@app.get("/")
def home():
    return send_from_directory(app.static_folder, "index.html")

@app.get("/api/products")
def get_products():
    with get_connection() as connection:
        rows = connection.execute("SELECT * FROM products ORDER BY id").fetchall()
    return jsonify([dict(row) for row in rows])

@app.post("/api/register")
def register():
    data = request.get_json(silent=True) or {}
    name = str(data.get("name", "")).strip()
    email = str(data.get("email", "")).strip().lower()
    password = str(data.get("password", ""))
    if len(name) < 2 or "@" not in email or len(password) < 8:
        return jsonify({"error": "Enter a valid name, email and password (at least 8 characters)."}), 400
    try:
        with get_connection() as connection:
            connection.execute(
                "INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)",
                (name, email, generate_password_hash(password))
            )
    except sqlite3.IntegrityError:
        return jsonify({"error": "An account with this email already exists."}), 409
    return jsonify({"message": "Account created successfully."}), 201

if __name__ == "__main__":
    app.run(debug=True, port=5000)
