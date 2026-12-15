# NEXORA — Technology Shop

A student project for an online technology shop.

## Project structure

- `frontend/` — HTML pages, CSS styling and browser JavaScript.
- `backend/` — Python Flask server, SQLite database setup and SQL schema.

## Run the project

1. Install Python 3.
2. Open a terminal in the repository folder.
3. Install dependencies: `pip install -r backend/requirements.txt`
4. Start the server: `python backend/server.py`
5. Open `http://127.0.0.1:5000` in your browser.

The server creates the SQLite database and inserts six sample products on first start.

## API routes

- `GET /api/products` — returns the products stored in SQLite.
- `POST /api/register` — creates an account and stores a password hash.

This is a learning project, not a production-ready store. Checkout and payment are not implemented.
