import urllib.request
import json
import ssl

url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=AIzaSyAAif_hg2kg9-Df1ixMtxus6VxZKY37ZnM"
headers = {'Content-Type': 'application/json'}
data = json.dumps({"contents": [{"parts": [{"text": "Hello"}]}]}).encode('utf-8')

req = urllib.request.Request(url, data=data, headers=headers, method='POST')
ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

try:
    with urllib.request.urlopen(req, context=ctx) as response:
        print("Status:", response.status)
        print("Body:", response.read().decode('utf-8'))
except urllib.error.HTTPError as e:
    print("HTTP Error:", e.code)
    print("Error Body:", e.read().decode('utf-8'))
except Exception as e:
    print("Other Error:", e)
