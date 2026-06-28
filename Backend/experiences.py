from flask import render_template, request, redirect, session
from app import app
from config import get_connection


# ==========================
# TAMPILKAN DATA EXPERIENCE
# ==========================
@app.route('/experiences')
def experiences():

    if 'user' not in session:
        return redirect('/login')

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM experiences")
    data = cursor.fetchall()

    cursor.close()
    conn.close()

    return render_template(
        'admin/experiences.html',
        experiences=data
    )


# ==========================
# TAMBAH EXPERIENCE
# ==========================
@app.route('/experiences/tambah', methods=['POST'])
def experience_tambah():

    if 'user' not in session:
        return redirect('/login')

    posisi = request.form['posisi']
    perusahaan = request.form['perusahaan']
    durasi = request.form['durasi']
    deskripsi = request.form['deskripsi']

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO experiences (
            posisi,
            perusahaan,
            durasi,
            deskripsi
        )
        VALUES (%s, %s, %s, %s)
    """, (
        posisi,
        perusahaan,
        durasi,
        deskripsi
    ))

    conn.commit()

    cursor.close()
    conn.close()

    return redirect('/experiences')


# ==========================
# EDIT EXPERIENCE
# ==========================
@app.route('/experiences/edit/<int:id>', methods=['POST'])
def experience_edit(id):

    if 'user' not in session:
        return redirect('/login')

    posisi = request.form['posisi']
    perusahaan = request.form['perusahaan']
    durasi = request.form['durasi']
    deskripsi = request.form['deskripsi']

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        UPDATE experiences
        SET posisi=%s,
            perusahaan=%s,
            durasi=%s,
            deskripsi=%s
        WHERE id=%s
    """, (
        posisi,
        perusahaan,
        durasi,
        deskripsi,
        id
    ))

    conn.commit()

    cursor.close()
    conn.close()

    return redirect('/experiences')


# ==========================
# HAPUS EXPERIENCE
# ==========================
@app.route('/experiences/hapus/<int:id>')
def experience_hapus(id):

    if 'user' not in session:
        return redirect('/login')

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        "DELETE FROM experiences WHERE id=%s",
        (id,)
    )

    conn.commit()

    cursor.close()
    conn.close()

    return redirect('/experiences')