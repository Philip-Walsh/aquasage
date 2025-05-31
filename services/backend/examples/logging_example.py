import asyncio
from datetime import datetime, timedelta
from src.db.repository import LogRepository
from src.db.config import get_db
from src.db.models import LogType


async def main():
    # Initialize repository
    log_repo = LogRepository()
    db = next(get_db())

    try:
        # Add some measurement logs
        print("Adding measurement logs...")
        for i in range(3):
            await log_repo.add_log(
                db=db,
                log_type=LogType.MEASUREMENT,
                data={
                    "ph": 7.0 + (i * 0.1),
                    "temperature": 24.0 + (i * 0.5),
                    "notes": f"Measurement {i+1}"
                },
                user_id="test_user",
                ph=7.0 + (i * 0.1),
                temperature=24.0 + (i * 0.5)
            )

        # Add a system log
        print("Adding system log...")
        await log_repo.add_log(
            db=db,
            log_type=LogType.SYSTEM,
            data={
                "event": "system_startup",
                "details": {"version": "1.0.0"}
            },
            source="system"
        )

        # Add an error log
        print("Adding error log...")
        await log_repo.add_log(
            db=db,
            log_type=LogType.ERROR,
            data={"message": "Test error"},
            error_type="test_error",
            error_message="This is a test error",
            user_id="test_user"
        )

        # Get recent measurements
        print("\nGetting recent measurements...")
        measurements = await log_repo.get_logs(
            db=db,
            log_type=LogType.MEASUREMENT,
            user_id="test_user",
            size=5
        )
        print(f"Found {len(measurements)} measurements:")
        for m in measurements:
            print(f"- pH: {m['ph']}, Temperature: {m['temperature']}")

        # Get logs within time range
        print("\nGetting logs within time range...")
        end_time = datetime.utcnow()
        start_time = end_time - timedelta(hours=1)
        time_range_logs = await log_repo.get_logs(
            db=db,
            start_time=start_time,
            end_time=end_time
        )
        print(f"Found {len(time_range_logs)} logs in the last hour")

        # Search logs
        print("\nSearching logs...")
        search_results = await log_repo.search_logs(
            db=db,
            query="test",
            fields=["data.*", "error_message"]
        )
        print(f"Found {len(search_results)} logs matching 'test'")

        # Get aggregations
        print("\nGetting pH aggregations...")
        ph_stats = await log_repo.get_aggregations(
            db=db,
            field="ph",
            start_time=start_time,
            end_time=end_time
        )
        print("pH statistics:")
        for stat in ph_stats:
            print(f"- Value: {stat['key']}, Count: {stat['doc_count']}")

    except Exception as e:
        print(f"Error: {str(e)}")
        # Log the error
        await log_repo.add_log(
            db=db,
            log_type=LogType.ERROR,
            data={"error": str(e)},
            error_type="example_error",
            error_message=str(e)
        )

if __name__ == "__main__":
    asyncio.run(main())
