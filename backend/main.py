import os
import logging
from pathlib import Path
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from dotenv import load_dotenv
from models import EnquiryRequest, EnquiryResponse
from email_service import send_enquiry_email

# Load environment variables
load_dotenv()

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Initialize FastAPI app
app = FastAPI(
    title="The Brain Tech Pvt. Ltd. Consulting API",
    description="API for DMIT and MindTech consulting website",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:5173",
        "http://127.0.0.1:3000",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health")
async def health_check():
    """Health check endpoint."""
    return {"status": "healthy"}


@app.post("/api/enquiry", response_model=EnquiryResponse)
async def submit_enquiry(enquiry: EnquiryRequest):
    """
    Submit an enquiry form and send email notification.
    
    Args:
        enquiry: EnquiryRequest model with form data
        
    Returns:
        EnquiryResponse with success status and message
    """
    try:
        # Convert Pydantic model to dict
        enquiry_data = enquiry.model_dump()
        
        # Send email
        send_enquiry_email(enquiry_data)
        
        logger.info(f"Enquiry submitted successfully from: {enquiry.email}")
        
        return EnquiryResponse(
            success=True,
            message="Your enquiry has been submitted successfully. We will get back to you soon."
        )
        
    except ValueError as e:
        logger.error(f"Configuration error: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail="Server configuration error. Please contact support."
        )
    except Exception as e:
        logger.error(f"Error processing enquiry: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail=f"Failed to submit enquiry: {str(e)}"
        )


# Serve frontend static files (if dist folder exists)
frontend_dist_path = Path(__file__).parent.parent / "frontend" / "dist"

if frontend_dist_path.exists():
    # Mount static files (JS, CSS, images, etc.)
    app.mount("/assets", StaticFiles(directory=str(frontend_dist_path / "assets")), name="static")

    # Serve vite.svg and other root-level static files
    @app.get("/vite.svg")
    async def serve_vite_svg():
        svg_path = frontend_dist_path / "vite.svg"
        if svg_path.exists():
            return FileResponse(svg_path)
        return JSONResponse({"error": "Not found"}, status_code=404)

    # SPA catch-all route: serve index.html for all non-API routes
    @app.get("/{full_path:path}")
    async def serve_spa(request: Request, full_path: str):
        """
        Serve the React SPA index.html for all non-API routes.
        This enables client-side routing.
        """
        # Don't serve index.html for API routes
        if full_path.startswith("api/"):
            return JSONResponse({"error": "Not found"}, status_code=404)

        # Don't serve index.html for static assets
        if full_path.startswith("assets/"):
            return JSONResponse({"error": "Not found"}, status_code=404)

        # Serve index.html for all other routes (SPA routing)
        index_path = frontend_dist_path / "index.html"
        if index_path.exists():
            return FileResponse(index_path)

        return JSONResponse({"error": "Frontend not built"}, status_code=404)

    logger.info(f"Frontend static files mounted from {frontend_dist_path}")
else:
    logger.warning(f"Frontend dist folder not found at {frontend_dist_path}. Static file serving disabled.")

    # Fallback root endpoint if frontend not built
    @app.get("/")
    async def root():
        """Root endpoint - API info when frontend not built."""
        return {
            "message": "The Brain Tech Pvt. Ltd. Consulting API",
            "status": "running",
            "docs": "/docs"
        }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

