from fastapi import FastAPI, File, UploadFile, Header, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
import pandas as pd
from typing import Optional
import os

app = FastAPI(title="Laécio.AI API", description="Spreadsheet processing API with AI capabilities")

# Add CORS middleware to allow frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify exact origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Serve frontend build
if os.path.exists("frontend/build"):
    app.mount("/", StaticFiles(directory="frontend/build", html=True), name="frontend")

# Fixed API key for all users
FIXED_API_KEY = "fixed-api-key-12345"

def verify_api_key(x_api_key: str = Header(...)):
    """Verify API key from request header"""
    if x_api_key != FIXED_API_KEY:
        raise HTTPException(status_code=401, detail="Invalid API Key")
    return x_api_key

@app.get("/api/")
async def root():
    return {"message": "Welcome to Laécio.AI API"}

@app.get("/api/health")
async def health_check():
    return {"status": "healthy"}

@app.post("/api/process-spreadsheet")
async def process_spreadsheet(
    file: UploadFile = File(...),
    api_key: str = Depends(verify_api_key)
):
    """
    Process spreadsheet file and return AI-powered insights
    """
    try:
        # Check file extension
        file_extension = os.path.splitext(file.filename)[1].lower()
        if file_extension not in ['.xlsx', '.xls', '.csv']:
            raise HTTPException(status_code=400, detail="Invalid file type. Please upload .xlsx, .xls, or .csv files.")
        
        # Read file content
        content = await file.read()
        
        # Process the spreadsheet based on file type
        if file_extension == '.csv':
            df = pd.read_csv(pd.compat.StringIO(content.decode('utf-8')))
        else:
            df = pd.read_excel(pd.compat.BytesIO(content))
        
        # Basic analysis
        analysis_result = {
            "filename": file.filename,
            "rows": len(df),
            "columns": len(df.columns),
            "column_names": df.columns.tolist(),
            "data_sample": df.head().to_dict(),
            "summary_statistics": df.describe().to_dict() if not df.empty else {},
            "missing_values": df.isnull().sum().to_dict()
        }
        
        return analysis_result
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing file: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    port = int(os.environ.get("PORT", 8000))
    uvicorn.run(app, host="0.0.0.0", port=port)