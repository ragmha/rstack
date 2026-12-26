import sqlite3
import urllib.request
from pathlib import Path


def read_inbox():
    """New emails from anyone who writes to support@."""
    return [path.read_text() for path in Path("inbox").glob("*.txt")]


def find_customer(term):
    """Name, address and order history for customers that match the term."""
    db = sqlite3.connect("file:customers.db?mode=ro", uri=True)
    return db.execute("SELECT * FROM customers WHERE name LIKE ?", (f"%{term}%",)).fetchall()


def save_draft(ticket, text):
    """Saves a draft reply for a person to check."""
    Path("drafts", f"{int(ticket)}.txt").write_text(text)


def preview_link(url):
    """Page title for a link, so that the draft can show it."""
    page = urllib.request.urlopen(url, timeout=5).read(4096).decode(errors="ignore")
    return page.partition("<title>")[2].partition("</title>")[0]


TOOLS = [read_inbox, find_customer, save_draft, preview_link]
