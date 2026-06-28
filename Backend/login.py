from flask import render_template, request, redirect, session
from config import get_connection
from app import app


@app.route('/login', methods=['GET', 'POST'])
def login():

    if request.method == 'POST':

        username = request.form['username']
        password = request.form['password']

        conn = get_connection()
        cursor = conn.cursor()

        cursor.execute("""
            SELECT * FROM users
            WHERE username=%s
            AND password_hash=%s
        """, (username, password))

        user = cursor.fetchone()

        cursor.close()
        conn.close()

        if user:

            session['user'] = username

            return redirect('/dashboard')

        return "Username atau Password Salah"

    return render_template('admin/login.html')


@app.route('/logout')
def logout():

    session.pop('user', None)

    return redirect('/login')