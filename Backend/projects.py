import os

import cloudinary
import cloudinary.uploader

from flask import render_template, request, redirect, session
from app import app
from config import get_connection

cloudinary.config(
    cloud_name=os.getenv("CLOUDINARY_CLOUD_NAME"),
    api_key=os.getenv("CLOUDINARY_API_KEY"),
    api_secret=os.getenv("CLOUDINARY_API_SECRET"),
    secure=True
)

# ==========================
# TAMPILKAN PROJECT
# ==========================
@app.route('/projects')
def projects():

    if 'user' not in session:
        return redirect('/login')

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM projects")
    data = cursor.fetchall()

    cursor.close()
    conn.close()

    return render_template(
        'admin/projects.html',
        projects=data
    )


# ==========================
# TAMBAH PROJECT
# ==========================
@app.route('/projects/tambah', methods=['POST'])
def project_tambah():

    if 'user' not in session:
        return redirect('/login')

    nama_project = request.form['nama_project']
    deskripsi = request.form['deskripsi']
    link_project = request.form['link_project']

    image = request.files['image']

    image_url = ""

    if image:
        upload = cloudinary.uploader.upload(
            image,
            folder="portfolio/projects"
        )
        image_url = upload["secure_url"]

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO projects
        (
            nama_project,
            deskripsi,
            link_project,
            image
        )
        VALUES
        (
            %s,%s,%s,%s
        )
    """, (
        nama_project,
        deskripsi,
        link_project,
        image_url
    ))

    conn.commit()

    cursor.close()
    conn.close()

    return redirect('/projects')


# ==========================
# EDIT PROJECT
# ==========================
@app.route('/projects/edit/<int:id>', methods=['POST'])
def project_edit(id):

    if 'user' not in session:
        return redirect('/login')

    nama_project = request.form['nama_project']
    deskripsi = request.form['deskripsi']
    link_project = request.form['link_project']

    image = request.files['image']

    conn = get_connection()
    cursor = conn.cursor()

    if image and image.filename != "":

        upload = cloudinary.uploader.upload(
            image,
            folder="portfolio/projects"
        )

        image_url = upload["secure_url"]

        cursor.execute("""
            UPDATE projects
            SET
                nama_project=%s,
                deskripsi=%s,
                link_project=%s,
                image=%s
            WHERE id=%s
        """, (
            nama_project,
            deskripsi,
            link_project,
            image_url,
            id
        ))

    else:

        cursor.execute("""
            UPDATE projects
            SET
                nama_project=%s,
                deskripsi=%s,
                link_project=%s
            WHERE id=%s
        """, (
            nama_project,
            deskripsi,
            link_project,
            id
        ))

    conn.commit()

    cursor.close()
    conn.close()

    return redirect('/projects')


# ==========================
# HAPUS PROJECT
# ==========================
@app.route('/projects/hapus/<int:id>')
def project_hapus(id):

    if 'user' not in session:
        return redirect('/login')

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        "DELETE FROM projects WHERE id=%s",
        (id,)
    )

    conn.commit()

    cursor.close()
    conn.close()

    return redirect('/projects')