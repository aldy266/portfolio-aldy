from flask import render_template, request, redirect, session
from app import app
from config import get_connection


# ==========================
# TAMPILKAN PROFILE
# ==========================
@app.route('/profiles')
def profiles():

    if 'user' not in session:
        return redirect('/login')

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM profiles")
    data = cursor.fetchall()

    cursor.close()
    conn.close()

    return render_template(
        'admin/profiles.html',
        profiles=data
    )


# ==========================
# TAMBAH PROFILE
# ==========================
@app.route('/profiles/tambah', methods=['POST'])
def profile_tambah():

    if 'user' not in session:
        return redirect('/login')

    nama = request.form['nama']
    profesi = request.form['profesi']
    bio = request.form['bio']
    email = request.form['email']
    telepon = request.form['telepon']

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO profiles (
            nama,
            profesi,
            bio,
            email,
            telepon
        )
        VALUES (%s,%s,%s,%s,%s)
    """, (
        nama,
        profesi,
        bio,
        email,
        telepon
    ))

    conn.commit()

    cursor.close()
    conn.close()

    return redirect('/profiles')


# ==========================
# EDIT PROFILE
# ==========================
@app.route('/profiles/edit/<int:id>', methods=['POST'])
def profile_edit(id):

    if 'user' not in session:
        return redirect('/login')

    nama = request.form['nama']
    profesi = request.form['profesi']
    bio = request.form['bio']
    email = request.form['email']
    telepon = request.form['telepon']

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        UPDATE profiles
        SET nama=%s,
            profesi=%s,
            bio=%s,
            email=%s,
            telepon=%s
        WHERE id=%s
    """, (
        nama,
        profesi,
        bio,
        email,
        telepon,
        id
    ))

    conn.commit()

    cursor.close()
    conn.close()

    return redirect('/profiles')

# ==========================
# HAPUS PROFILE
# ==========================
@app.route('/profiles/hapus/<int:id>')
def profile_hapus(id):

    if 'user' not in session:
        return redirect('/login')

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        "DELETE FROM profiles WHERE id=%s",
        (id,)
    )

    conn.commit()

    cursor.close()
    conn.close()

    return redirect('/profiles')