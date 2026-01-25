import os
import smtplib
import logging
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from typing import Dict

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


def get_smtp_config() -> Dict[str, str]:
    """Get SMTP configuration from environment variables."""
    smtp_email = os.getenv("SMTP_EMAIL")
    smtp_password = os.getenv("SMTP_PASSWORD")
    smtp_receiver = os.getenv("SMTP_RECEIVER")
    
    if not smtp_email or not smtp_password or not smtp_receiver:
        raise ValueError(
            "Missing SMTP configuration. Please set SMTP_EMAIL, SMTP_PASSWORD, and SMTP_RECEIVER environment variables."
        )
    
    return {
        "email": smtp_email,
        "password": smtp_password,
        "receiver": smtp_receiver,
    }


def format_enquiry_email(enquiry_data: Dict) -> str:
    """Format enquiry data into a readable email body."""
    email_body = f"""
New Enquiry Received

Contact Information:
--------------------
Name: {enquiry_data.get('name', 'N/A')}
Email: {enquiry_data.get('email', 'N/A')}
Phone: {enquiry_data.get('phone', 'N/A')}
Age: {enquiry_data.get('age', 'N/A')}

Purpose of Enquiry:
-------------------
{enquiry_data.get('purpose', 'N/A')}

Message:
--------
{enquiry_data.get('message', 'N/A')}

---
This enquiry was submitted through the The Brain Tech Pvt. Ltd. Consulting website.
"""
    return email_body


def send_enquiry_email(enquiry_data: Dict) -> bool:
    """
    Send enquiry email using SMTP.
    
    Args:
        enquiry_data: Dictionary containing enquiry form data
        
    Returns:
        bool: True if email sent successfully, False otherwise
    """
    try:
        config = get_smtp_config()
        
        # Create message
        msg = MIMEMultipart()
        msg['From'] = config["email"]
        msg['To'] = config["receiver"]
        msg['Subject'] = "Enquiry"
        
        # Create email body
        body = format_enquiry_email(enquiry_data)
        msg.attach(MIMEText(body, 'plain'))
        
        # Connect to Gmail SMTP server
        smtp_server = "smtp.gmail.com"
        smtp_port = 587
        
        logger.info(f"Connecting to SMTP server: {smtp_server}:{smtp_port}")
        
        server = smtplib.SMTP(smtp_server, smtp_port)
        server.starttls()  # Enable encryption
        server.login(config["email"], config["password"])
        
        # Send email
        text = msg.as_string()
        server.sendmail(config["email"], config["receiver"], text)
        server.quit()
        
        logger.info(f"Enquiry email sent successfully to {config['receiver']}")
        return True
        
    except ValueError as e:
        logger.error(f"Configuration error: {str(e)}")
        raise
    except smtplib.SMTPAuthenticationError as e:
        logger.error(f"SMTP authentication error: {str(e)}")
        raise Exception("Failed to authenticate with email server. Please check your credentials.")
    except smtplib.SMTPException as e:
        logger.error(f"SMTP error: {str(e)}")
        raise Exception(f"Failed to send email: {str(e)}")
    except Exception as e:
        logger.error(f"Unexpected error sending email: {str(e)}")
        raise Exception(f"An unexpected error occurred: {str(e)}")

