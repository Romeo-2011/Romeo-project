"""Database helpers for the NEXORA shop (SQLite)."""
import sqlite3
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
DB_PATH = BASE_DIR / "nexora.db"

def get_connection():
    connection = sqlite3.connect(DB_PATH)
    connection.row_factory = sqlite3.Row
    return connection

def initialize_database():
    schema = (BASE_DIR / "schema.sql").read_text(encoding="utf-8")
    with get_connection() as connection:
        connection.executescript(schema)
        count = connection.execute("SELECT COUNT(*) FROM products").fetchone()[0]
        if count == 0:
            products = [
                ("Pulse Wireless Headphones", "Audio", 89, "BESTSELLER", "Comfortable over-ear sound for work, travel and everything between.", "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80"),
                ("Orbit Smart Watch", "Wearables", 129, "NEW", "A clean everyday companion for activity, alerts and time.", "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80"),
                ("Studio Wireless Speaker", "Audio", 74, "POPULAR", "Room-filling sound in a compact, minimal design.", "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80"),
                ("Aero Laptop", "Computers", 899, "FEATURED", "A capable everyday laptop for ideas, study and creative work.", "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80"),
                ("Nova Mirrorless Camera", "Cameras", 649, "CREATOR PICK", "Capture details, places and moments with clarity.", "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80"),
                ("Arc Mechanical Keyboard", "Accessories", 99, "DESK ESSENTIAL", "A satisfying typing experience for focused work and play.", "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80"),
            ]
            connection.executemany("INSERT INTO products (name, category, price, tag, description, image) VALUES (?, ?, ?, ?, ?, ?)", products)
