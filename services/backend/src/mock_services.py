from typing import Dict, Any
import random
from datetime import datetime, timedelta


class MockOpenAI:
    def __init__(self):
        self.responses = [
            "Based on your system parameters, I recommend adjusting the pH to 6.8.",
            "Your fish appear to be healthy. Continue with the current feeding schedule.",
            "The water temperature is optimal for your current setup.",
            "Consider adding more aeration to improve dissolved oxygen levels.",
            "Your plant growth rate is within normal parameters.",
        ]

    def get_response(self, prompt: str) -> str:
        return random.choice(self.responses)


class MockSupabase:
    def __init__(self):
        self.sensor_data = {
            "ph": 6.8,
            "temperature": 24.5,
            "dissolved_oxygen": 6.2,
            "ammonia": 0.1,
            "nitrite": 0.05,
            "nitrate": 5.0,
        }

        self.logs = []
        self._generate_mock_logs()

    def _generate_mock_logs(self):
        base_time = datetime.now()
        for i in range(10):
            log_time = base_time - timedelta(days=i)
            self.logs.append({
                "timestamp": log_time.isoformat(),
                "type": random.choice(["measurement", "intervention", "observation"]),
                "data": {
                    "ph": round(random.uniform(6.5, 7.2), 1),
                    "temperature": round(random.uniform(22, 26), 1),
                    "notes": f"Mock log entry {i+1}"
                }
            })

    def get_sensor_data(self) -> Dict[str, Any]:
        # Simulate slight variations in sensor readings
        return {
            "ph": round(self.sensor_data["ph"] + random.uniform(-0.2, 0.2), 1),
            "temperature": round(self.sensor_data["temperature"] + random.uniform(-0.5, 0.5), 1),
            "dissolved_oxygen": round(self.sensor_data["dissolved_oxygen"] + random.uniform(-0.3, 0.3), 1),
            "ammonia": round(self.sensor_data["ammonia"] + random.uniform(-0.02, 0.02), 2),
            "nitrite": round(self.sensor_data["nitrite"] + random.uniform(-0.01, 0.01), 2),
            "nitrate": round(self.sensor_data["nitrate"] + random.uniform(-0.5, 0.5), 1),
        }

    def get_logs(self, limit: int = 10) -> list:
        return self.logs[:limit]

    def add_log(self, log_data: Dict[str, Any]) -> Dict[str, Any]:
        log_entry = {
            "timestamp": datetime.now().isoformat(),
            "type": log_data.get("type", "observation"),
            "data": log_data
        }
        self.logs.insert(0, log_entry)
        return log_entry
