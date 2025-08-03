from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime

class LegalQuery(BaseModel):
    """Model for legal queries submitted by users"""
    query: str = Field(..., description="The legal question asked by the user")
    user_id: Optional[str] = Field(None, description="ID of the user who submitted the query")
    timestamp: datetime = Field(default_factory=datetime.now, description="When the query was submitted")
    
class LegalResponse(BaseModel):
    """Model for responses to legal queries"""
    query: str = Field(..., description="The original legal question")
    response: str = Field(..., description="The AI-generated response to the query")
    references: Optional[List[str]] = Field(None, description="Legal references or sources used")
    disclaimer: str = Field(
        "This information is provided as general guidance and should not be considered as legal advice. "
        "For specific legal matters, please consult with a qualified lawyer.",
        description="Legal disclaimer"
    )
    timestamp: datetime = Field(default_factory=datetime.now, description="When the response was generated")