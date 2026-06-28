from flask import render_template, redirect, session
from app import app
from config import get_connection


@app.route('/dashboard')
def dashboard():

    if 'user' not in session:
        return redirect('/login')

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT COUNT(*) FROM profiles")
    total_profile = cursor.fetchone()[0]

    cursor.execute("SELECT COUNT(*) FROM skills")
    total_skill = cursor.fetchone()[0]

    cursor.execute("SELECT COUNT(*) FROM experiences")
    total_experience = cursor.fetchone()[0]

    cursor.execute("SELECT COUNT(*) FROM projects")
    total_project = cursor.fetchone()[0]

    cursor.execute("SELECT COUNT(*) FROM contacts")
    total_contact = cursor.fetchone()[0]

    cursor.close()
    conn.close()

    return render_template(
        'admin/dashboard.html',
        total_profiles=total_profile,
        total_skill=total_skill,
        total_experience=total_experience,
        total_project=total_project,
        total_contact=total_contact
    )