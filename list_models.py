import urllib.request
import json
import ssl

url = "https://generativelanguage.googleapis.com/v1beta/models?key=AIzaSyAAif_hg2kg9-Df1ixMtxus6VxZKY37ZnM"

req = urllib.request.Request(url, method='GET')
ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

try:
    with urllib.request.urlopen(req, context=ctx) as response:
        body = response.read().decode('utf-8')
        data = json.loads(body)
        print("Available Models:")
        for m in data.get('models', []):
            if 'generateContent' in m.get('supportedGenerationMethods', []):
                print(m['name'])
except Exception as e:
    print("Error:", e)
