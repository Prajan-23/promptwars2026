"""Indian Standard Time (IST) helper utilities."""

from datetime import datetime, timedelta, timezone

IST = timezone(timedelta(hours=5, minutes=30), name="IST")


def get_current_ist_timestamp() -> str:
    """Return the current timestamp formatted in Indian Standard Time (IST)."""
    return datetime.now(IST).strftime("%Y-%m-%d %H:%M:%S IST")
