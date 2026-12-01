"""Re-render the exact PDF regions recorded in both source-question banks."""
from pathlib import Path
import json,fitz
root=Path(__file__).resolve().parents[1]
for bank,pdf in [('bundel-bank.json',root.parent.parent/'Bundel Soal Sistem Basis Data.pdf'),('docs-bank.json',root/'sources/latihan-google-docs.pdf')]:
 document=fitz.open(pdf)
 for question in json.loads((root/bank).read_text())['items']:
  for crop in question['crops']:
   page=document[crop['page']-1];a,b,c,d=crop['box']
   clip=fitz.Rect(a*page.rect.width,b*page.rect.height,c*page.rect.width,d*page.rect.height)
   page.get_pixmap(matrix=fitz.Matrix(2,2),clip=clip).save(str(root/crop['path']))
 print('Rendered',bank)
