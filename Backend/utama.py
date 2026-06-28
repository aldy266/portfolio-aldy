from flask import render_template
from app import app
from config import get_connection


@app.route('/portfolio')
def portfolio():

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM profiles LIMIT 1")
    profile = cursor.fetchone()

    cursor.execute("SELECT * FROM skills")
    skills = cursor.fetchall()

    cursor.execute("SELECT * FROM experiences")
    experiences = cursor.fetchall()

    cursor.execute("SELECT * FROM projects")
    projects = cursor.fetchall()

    cursor.close()
    conn.close()

    return render_template(
        'utama/utama.html',
        profile=profile,
        skills=skills,
        experiences=experiences,
        projects=projects
    )


@app.route('/')
def home():
    return portfolio()