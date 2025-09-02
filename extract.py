import pdfplumber
import pandas as pd

rows = []
with pdfplumber.open("students.pdf") as pdf:
    for page in pdf.pages:
        table = page.extract_table()
        for row in table:
            rows.append(row)

df = pd.DataFrame(rows[1:], columns=rows[0])  # first row = header
df.to_json("students.json", orient="records", indent=2)
