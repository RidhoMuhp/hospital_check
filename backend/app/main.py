from fastapi import FastAPI
from app.routers.laporan import router as laporan_router
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Paperless REST API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   # sementara, nanti bisa dipersempit
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(laporan_router)
