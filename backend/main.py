import os
import logging
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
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
    title="DMIT & MindTech Consulting API",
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


@app.get("/")
async def root():
    """Health check endpoint."""
    return {
        "message": "DMIT & MindTech Consulting API",
        "status": "running"
    }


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


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

