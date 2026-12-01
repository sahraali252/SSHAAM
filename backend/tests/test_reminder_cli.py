from unittest.mock import MagicMock
import app.reminders as reminders


def test_reminder_cli_execution(monkeypatch, capsys):
    initialize = MagicMock()
    generate = MagicMock(return_value=3)
    session = MagicMock()

    monkeypatch.setattr(reminders, "initialize_database", initialize)
    monkeypatch.setattr(reminders, "generate_deadline_reminders", generate)
    monkeypatch.setattr(reminders, "SessionLocal", session)

    reminders.main()

    initialize.assert_called_once_with(reminders.engine)
    generate.assert_called_once_with(
        session.return_value.__enter__.return_value
    )

    assert "Created 3 deadline reminders." in capsys.readouterr().out


def test_reminder_cli_no_reminders(monkeypatch, capsys):
    monkeypatch.setattr(
        reminders, "initialize_database", MagicMock()
    )
    monkeypatch.setattr(
        reminders, "SessionLocal", MagicMock()
    )
    monkeypatch.setattr(
        reminders, "generate_deadline_reminders",
        MagicMock(return_value=0)
    )

    reminders.main()

    assert "Created 0 deadline reminders." in capsys.readouterr().out
