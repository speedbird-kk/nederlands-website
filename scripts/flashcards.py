from pathlib import Path
import pandas as pd

# Get current directory that flashcards.py is in
current_dir = Path(__file__).resolve().parent 

# Navigate up to root then into data folder
excel_path = current_dir.parent / 'data' / 'flashcards.xlsx'
output_path = current_dir.parent / 'data' / 'flashcards.json'

df = pd.read_excel(excel_path)
df.to_json(output_path, orient='records', indent=2)

print(f"JSON saved to: {output_path}")
