"""Backend registry and deterministic selection.

No solver is a hard dependency of OmniCam: importing this package must succeed
on a machine with no OpenCV and no pycolmap, because
otherwise a missing tracker would take the whole node pack down with it.
Availability is therefore probed lazily, and the runtime classes are imported
inside ``solve``.
"""

from __future__ import annotations

from .base import (
    BackendAvailability,
    BackendUnavailableError,
    CameraMotionBackend,
    SolveError,
    coverage_ratio,
    report_progress,
)
from .opencv_vo import OpenCvSiftBackend
from .pycolmap_vo import PycolmapBackend

METHODS = ("auto", "pycolmap", "opencv_sift")

# Ordered by solve quality: `auto` walks this list and takes the first backend
# that is actually installed. pycolmap comes first: bundle-adjusted
# Structure-from-Motion rather than frame-to-frame essential-matrix VO, so it
# does not zero out translation on a low-parallax segment the way OpenCV/SIFT's
# own module documents doing.
BACKEND_CLASSES: tuple[type, ...] = (PycolmapBackend, OpenCvSiftBackend)
BACKENDS_BY_NAME = {backend.name: backend for backend in BACKEND_CLASSES}  # type: ignore[attr-defined]


def backend_availability() -> dict[str, BackendAvailability]:
    """Probe every backend. Never raises: an unavailable backend is a result, not an error."""
    report: dict[str, BackendAvailability] = {}
    for backend in BACKEND_CLASSES:
        try:
            report[backend.name] = backend.availability()  # type: ignore[attr-defined]
        except Exception as exc:  # noqa: BLE001 - third-party import machinery may raise anything
            report[backend.name] = BackendAvailability(False, f"availability probe failed: {exc}")  # type: ignore[attr-defined]
    return report


def _no_backend_message(report: dict[str, BackendAvailability]) -> str:
    lines = ["No OmniCam camera-tracking backend is available."]
    labels = {"pycolmap": "pycolmap", "opencv_sift": "OpenCV/SIFT"}
    for name, availability in report.items():
        lines.append(f"{labels.get(name, name)}: {availability.reason or 'unavailable'}")
    lines.append(
        "Install one of them following docs/NODES.md. OmniCam never installs Python "
        "packages for you."
    )
    return "\n".join(lines)


def select_backend(method: str) -> CameraMotionBackend:
    """Resolve a method widget value to a ready-to-run solver instance."""
    requested = str(method)
    if requested not in METHODS:
        raise BackendUnavailableError(f"Unknown extraction method {requested!r}; expected one of {list(METHODS)}")
    report = backend_availability()
    if requested == "auto":
        for backend in BACKEND_CLASSES:
            if report[backend.name].available:  # type: ignore[attr-defined]
                return backend()
        raise BackendUnavailableError(_no_backend_message(report))
    backend_class = BACKENDS_BY_NAME[requested]
    availability = report[requested]
    if not availability.available:
        raise BackendUnavailableError(backend_class.unavailable_message(availability.reason))  # type: ignore[attr-defined]
    return backend_class()


__all__ = [
    "BACKENDS_BY_NAME",
    "BACKEND_CLASSES",
    "METHODS",
    "BackendAvailability",
    "BackendUnavailableError",
    "CameraMotionBackend",
    "OpenCvSiftBackend",
    "PycolmapBackend",
    "SolveError",
    "backend_availability",
    "coverage_ratio",
    "report_progress",
    "select_backend",
]
