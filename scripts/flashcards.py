import pandas as pd

excel_path = '../data/flashcards.xlsx'
output_path = '../data/flashcards.json'

df = pd.read_excel(excel_path)
df.to_json(output_path, orient='records', indent=2)

