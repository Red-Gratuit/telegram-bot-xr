#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
XR Market - Mini App Telegram
Serveur web simple pour héberger les fichiers statiques
"""

from flask import Flask, send_from_directory, request
import os

app = Flask(__name__, static_folder='.')

# Route principale - sert index.html
@app.route('/')
def index():
    return send_from_directory('.', 'index.html')

# Routes pour tous les fichiers statiques
@app.route('/<path:path>')
def serve_static(path):
    return send_from_directory('.', path)

# Configuration pour Telegram Web App
@app.after_request
def after_request(response):
    # Headers pour sécurité et compatibilité Telegram
    response.headers['X-Content-Type-Options'] = 'nosniff'
    response.headers['X-Frame-Options'] = 'ALLOWALL'  # Permet l'iframe Telegram
    response.headers['Access-Control-Allow-Origin'] = '*'
    response.headers['Access-Control-Allow-Methods'] = 'GET, POST, OPTIONS'
    response.headers['Access-Control-Allow-Headers'] = 'Content-Type'
    return response

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 8080))
    app.run(host='0.0.0.0', port=port, debug=False)
