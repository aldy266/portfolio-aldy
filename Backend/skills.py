from flask import render_template, request, redirect, session
from app import app
from config import get_connection


# ==========================
# TAMPILKAN SKILL
# ==========================
@app.route('/skills')
def skills():

    if 'user' not in session:
        return redirect('/login')

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM skills")
    data = cursor.fetchall()

    cursor.close()
    conn.close()

    return render_template(
        'admin/skills.html',
        skills=data
    )


# ==========================
# TAMBAH SKILL
# ==========================
@app.route('/skills/tambah', methods=['POST'])
def skills_tambah():

    if 'user' not in session:
        return redirect('/login')

    nama_skill = request.form['nama_skill']

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO skills (
            nama_skill
        )
        VALUES (%s)
    """, (
        nama_skill,
    ))

    conn.commit()

    cursor.close()
    conn.close()

    return redirect('/skills')


# ==========================
# EDIT SKILL
# ==========================
@app.route('/skills/edit/<int:id>', methods=['POST'])
def skills_edit(id):

    if 'user' not in session:
        return redirect('/login')

    nama_skill = request.form['nama_skill']

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        UPDATE skills
        SET nama_skill=%s
        WHERE id=%s
    """, (
        nama_skill,
        id
    ))

    conn.commit()

    cursor.close()
    conn.close()

    return redirect('/skills')


# ==========================
# HAPUS SKILL
# ==========================
@app.route('/skills/hapus/<int:id>')
def skills_hapus(id):

    if 'user' not in session:
        return redirect('/login')

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        "DELETE FROM skills WHERE id=%s",
        (id,)
    )

    conn.commit()

    cursor.close()
    conn.close()

    return redirect('/skills')