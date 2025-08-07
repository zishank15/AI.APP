import os
from dotenv import load_dotenv
from flask import Flask, request, jsonify
from flask_cors import CORS
import requests

# Load environment variables
load_dotenv()

app = Flask(__name__)
CORS(app)

GEMINI_KEY = os.getenv('GEMINI_API_KEY')
GEMINI_URL = 'https://gemini.googleapis.com/v1/chat:generate'

# In-memory store for emotion analytics
emotion_log = []

@app.route('/api/chat', methods=['POST'])
def chat():
    user_msg = request.json.get('message', '')
    resp = requests.post(
        GEMINI_URL,
        headers={
            'Authorization': f'Bearer {GEMINI_KEY}',
            'Content-Type': 'application/json'
        },
        json={'model': 'gemini-1.5', 'prompt': user_msg}
    )
    if resp.status_code != 200:
        return jsonify({'reply': '(error)', 'error': resp.text}), resp.status_code
    data = resp.json()
    reply = data.get('candidates', [{}])[0].get('content', '')
    return jsonify({'reply': reply})

@app.route('/api/emotion', methods=['POST'])
def emotion():
    entry = request.json or {}
    emotion_log.append(entry)
    return jsonify({'status': 'ok'})

@app.route('/api/analytics', methods=['GET'])
def analytics():
    count = len(emotion_log)
    avg = sum(e['value'] for e in emotion_log) / count if count else 0
    return jsonify({'count': count, 'average': avg})

if __name__ == '__main__':
    app.run(debug=True, port=5000)

