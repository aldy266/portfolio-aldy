import os
import resend

from flask import (
    render_template,
    request,
    redirect,
    session,
    flash
)

from app import app
from config import get_connection


# ======================================
# RESEND CONFIG
# ======================================
resend.api_key = os.getenv("RESEND_API_KEY")


# ======================================
# TAMPILKAN DATA CONTACT
# ======================================
@app.route('/contacts')
def contacts():

    if 'user' not in session:
        return redirect('/login')

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT *
        FROM contacts
        ORDER BY created_at DESC
    """)

    data = cursor.fetchall()

    cursor.close()
    conn.close()

    return render_template(
        'admin/contacts.html',
        contacts=data
    )


# ======================================
# HAPUS CONTACT
# ======================================
@app.route('/contacts/hapus/<int:id>')
def contact_hapus(id):

    if 'user' not in session:
        return redirect('/login')

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        "DELETE FROM contacts WHERE id=%s",
        (id,)
    )

    conn.commit()

    cursor.close()
    conn.close()

    return redirect('/contacts')


# ======================================
# KIRIM PESAN DARI PORTFOLIO
# ======================================
@app.route('/contact/send', methods=['POST'])
def contact_send():

    nama = request.form['nama']
    email = request.form['email']
    subjek = request.form['subjek']
    pesan = request.form['pesan']

    # ==========================
    # SIMPAN KE DATABASE
    # ==========================
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO contacts
        (
            nama,
            email,
            subjek,
            pesan
        )
        VALUES
        (
            %s,
            %s,
            %s,
            %s
        )
    """, (
        nama,
        email,
        subjek,
        pesan
    ))

    conn.commit()

    cursor.close()
    conn.close()

# ==========================
# KIRIM EMAIL VIA RESEND
# ==========================
    try:

        penerima = os.getenv("EMAIL_PENERIMA")

        response = resend.Emails.send({

            "from": "Portfolio Aldy <onboarding@resend.dev>",

            "to": penerima,

            "subject": f"Pesan Baru: {subjek}",

            "reply_to": email,

            "html": f"""

                <h2>📩 Pesan Baru Dari Portfolio</h2>

                <p><b>Nama :</b> {nama}</p>

                <p><b>Email :</b> {email}</p>

                <p><b>Subjek :</b> {subjek}</p>

                <hr>

                <p><b>Isi Pesan :</b></p>

                <p>{pesan}</p>

            """

        })

        print(response)
        print("Email berhasil dikirim")

    except Exception as e:

        print("Gagal mengirim email :", e)

    # ==========================
    # NOTIFIKASI SUKSES
    # ==========================
    flash(
        "Pesan berhasil dikirim. Terima kasih telah menghubungi saya.",
        "success"
    )

    return redirect('/#contact')