"""Two fictional PDF files and a local response for the recorded walkthrough."""
from http.server import BaseHTTPRequestHandler, HTTPServer
from reportlab.pdfgen import canvas
import json

for name, body in [
    ('Analyst role', 'Build monthly sales reports with SQL, Excel and Power BI.'),
    ('Sample resume', 'Built monthly sales reports with SQL joins and Excel pivot tables.')]:
    pdf=canvas.Canvas(name+'.pdf')
    pdf.drawString(60,760,body)
    pdf.save()

class Example(BaseHTTPRequestHandler):
    def do_POST(self):
        data=json.loads(self.rfile.read(int(self.headers['Content-Length'])))
        pair=json.loads(data["messages"][-1]["content"])
        assert 'pivot tables' in pair["resume"] and 'Power BI' in pair["job"]
        row=dict(score=74, skill_match=67, strengths='Monthly sales reports use SQL joins and Excel pivot tables.',
                 missing_skills='Power BI is not mentioned in the sample resume.',
                 follow_up='Which dashboard tools have you used to present monthly sales trends?')
        message=dict(role="assistant", content=json.dumps(row))
        response=dict(id='example',object='chat.completion',created=0,model='example',
                      choices=[dict(index=0,finish_reason='stop',message=message)])
        self.send_response(200)
        self.send_header('Content-Type','application/json')
        self.end_headers()
        self.wfile.write(json.dumps(response).encode())
HTTPServer(('127.0.0.1',9456),Example).serve_forever()
