from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
import os

app = FastAPI(title="Smart Railway API")

# Path to the light-edition folder
FRONTEND_PATH = os.path.join(os.getcwd(), "light-edition")

# Serve the light-edition folder files at the root
app.mount("/", StaticFiles(directory=FRONTEND_PATH, html=True), name="frontend")

@app.get("/api/health")
async def health_check():
    """
    Simple health check endpoint.
    """
    return {"status": "online", "message": "Smart Railway API is running"}

if __name__ == "__main__":
    import uvicorn
    # In a real scenario, you'd run this via: uvicorn server:app --reload
    print("Welcome to Smart Railway System")
    print("Run the server with: uvicorn server:app --reload")
    uvicorn.run(app, host="127.0.0.1", port=8000)
