"""Comfy job cancellation propagates into a queued solve.

A queued Extractor solve polls a ComfyInterruptControl at every bounded wait.
When ComfyUI cancels the job, that poll raises and the solver abandons through
its existing cooperative-stop path.
"""

from __future__ import annotations

import pytest

from omnicam.comfy_compat import interrupt as interrupt_mod
from omnicam.comfy_compat.interrupt import (
    ComfyInterruptControl,
    ComfyReconCancel,
    check_interrupted,
)


class _InterruptedError(RuntimeError):
    """Stand-in for comfy.model_management.InterruptProcessingException."""


@pytest.fixture(autouse=True)
def _reset_interrupt_cache(monkeypatch):
    # Never touch the real ComfyUI primitive from a unit test.
    monkeypatch.setattr(interrupt_mod, "_LOOKED", False)
    monkeypatch.setattr(interrupt_mod, "_CHECK", None)


def test_check_interrupted_calls_the_resolved_primitive(monkeypatch):
    calls = []
    monkeypatch.setattr(interrupt_mod, "_LOOKED", True)
    monkeypatch.setattr(interrupt_mod, "_CHECK", lambda: calls.append(1))
    check_interrupted()
    check_interrupted()
    assert calls == [1, 1]


def test_check_interrupted_is_a_no_op_without_comfyui(monkeypatch):
    monkeypatch.setattr(interrupt_mod, "_LOOKED", True)
    monkeypatch.setattr(interrupt_mod, "_CHECK", None)
    check_interrupted()  # must not raise


def test_resolution_is_attempted_once_then_latched(monkeypatch):
    real_import = __builtins__["__import__"] if isinstance(__builtins__, dict) else __import__
    comfy_import_attempts = []

    def counting_import(name, *args, **kwargs):
        if name.startswith("comfy"):
            comfy_import_attempts.append(name)
            raise ImportError("no comfy in this test")
        return real_import(name, *args, **kwargs)

    monkeypatch.setattr("builtins.__import__", counting_import)
    check_interrupted()
    check_interrupted()
    check_interrupted()
    assert interrupt_mod._LOOKED is True
    assert len(comfy_import_attempts) == 1  # resolved once, then cached as None


def test_control_checkpoint_propagates_the_interruption():
    control = ComfyInterruptControl(check=lambda: (_ for _ in ()).throw(_InterruptedError()))
    with pytest.raises(_InterruptedError):
        control.checkpoint()


def test_control_cancelled_is_true_only_when_the_check_raises():
    assert ComfyInterruptControl(check=lambda: None).cancelled() is False
    raising = ComfyInterruptControl(check=lambda: (_ for _ in ()).throw(_InterruptedError()))
    assert raising.cancelled() is True


def test_recon_cancel_token_reports_a_comfy_interruption():
    assert ComfyReconCancel(check=lambda: None).is_cancelled() is False
    raising = ComfyReconCancel(check=lambda: (_ for _ in ()).throw(_InterruptedError()))
    assert raising.is_cancelled() is True
