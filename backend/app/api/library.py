from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import get_db
from ..models.paper import SavedPaper
from ..models.schemas import SaveRequest

router = APIRouter()

@router.get("/library")
def library(db: Session = Depends(get_db)):
    return {"items": [dict(paper_id=p.paper_id,title=p.title,authors=p.authors.split("|||"),year=p.year,abstract=p.abstract,source=p.source,doi=p.doi,url=p.url,note=p.note) for p in db.query(SavedPaper).order_by(SavedPaper.created_at.desc()).all()]}

@router.post("/library/save")
def save(req: SaveRequest, db: Session = Depends(get_db)):
    p = req.paper
    item = db.get(SavedPaper, p.id) or SavedPaper(paper_id=p.id)
    item.title, item.authors, item.year, item.abstract, item.source, item.doi, item.url, item.note = p.title, "|||".join(p.authors), p.year, p.abstract, p.source, p.doi, p.url, req.note
    db.add(item); db.commit()
    return {"saved": True, "paper_id": p.id}

@router.delete("/library/{paper_id}")
def remove(paper_id: str, db: Session = Depends(get_db)):
    item = db.get(SavedPaper, paper_id)
    if item: db.delete(item); db.commit()
    return {"removed": True}
