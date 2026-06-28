from flask import Flask, send_from_directory
from dotenv import load_dotenv
import os

load_dotenv()

print("RESEND_API_KEY =", os.getenv("RESEND_API_KEY"))
print("EMAIL_PENERIMA =", os.getenv("EMAIL_PENERIMA"))

app = Flask(__name__, template_folder='Frontend')
app.secret_key = os.getenv("SECRET_KEY", "default_key")


@app.route('/Frontend/<path:filename>')
def frontend_static(filename):
    return send_from_directory('Frontend', filename)


# IMPORT BACKEND
from Backend.login import *
from Backend.dashboard import *
from Backend.profiles import *
from Backend.skills import *
from Backend.experiences import *
from Backend.projects import *
from Backend.contacts import *
from Backend.utama import *


if __name__ == '__main__':
    app.run(debug=True)
