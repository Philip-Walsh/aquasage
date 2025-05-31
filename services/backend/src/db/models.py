from sqlalchemy import Column, Integer, String, Float, DateTime, JSON, Enum
from sqlalchemy.ext.declarative import declarative_base
from datetime import datetime
import enum

Base = declarative_base()


class LogType(enum.Enum):
    """Types of log entries"""
    MEASUREMENT = "measurement"
    SYSTEM = "system"
    USER = "user"
    ERROR = "error"
    WORKFLOW = "workflow"


class LogEntry(Base):
    """SQLAlchemy model for log entries"""
    __tablename__ = "logs"

    id = Column(Integer, primary_key=True, index=True)
    timestamp = Column(DateTime, default=datetime.utcnow, index=True)
    type = Column(Enum(LogType), nullable=False, index=True)
    data = Column(JSON, nullable=False)
    source = Column(String, nullable=True)
    user_id = Column(String, nullable=True, index=True)

    # Optional fields for measurements
    ph = Column(Float, nullable=True)
    temperature = Column(Float, nullable=True)
    dissolved_oxygen = Column(Float, nullable=True)

    # Optional fields for error logs
    error_type = Column(String, nullable=True)
    error_message = Column(String, nullable=True)

    # Optional fields for workflow logs
    workflow_id = Column(String, nullable=True, index=True)
    workflow_status = Column(String, nullable=True)

    def to_dict(self):
        """Convert model to dictionary"""
        return {
            "id": self.id,
            "timestamp": self.timestamp.isoformat(),
            "type": self.type.value,
            "data": self.data,
            "source": self.source,
            "user_id": self.user_id,
            "ph": self.ph,
            "temperature": self.temperature,
            "dissolved_oxygen": self.dissolved_oxygen,
            "error_type": self.error_type,
            "error_message": self.error_message,
            "workflow_id": self.workflow_id,
            "workflow_status": self.workflow_status
        }
