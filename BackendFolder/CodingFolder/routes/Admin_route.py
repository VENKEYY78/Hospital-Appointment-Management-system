from fastapi import APIRouter, HTTPException, status
from Config.database import get_connection

router = APIRouter()
