"""Cloudflare origin 5xx pages must not dictate a multi-minute backoff.

An ``ods.indtech.io`` origin timeout returns a Cloudflare problem-detail body whose
``retry_after`` is a canned constant (120 s for 504, 60 s for 502) aimed at the site owner.
Honouring it verbatim stalled every failed turn for ``api_max_retries`` x 120 s and re-sent the
whole prompt each attempt. These tests pin the clamp without weakening genuine provider cooldowns.
"""

from agent.retry_utils import (
    CLOUDFLARE_ORIGIN_RETRY_CAP_S,
    is_cloudflare_origin_error,
    provider_retry_after_seconds,
)


class _Resp:
    def __init__(self, headers=None):
        self.headers = headers or {}


class _Err(Exception):
    def __init__(self, body=None, headers=None):
        super().__init__("boom")
        self.body = body
        self.response = _Resp(headers)


def _cf_origin_body(retry_after, *, code=504):
    """The shape ods.indtech.io actually returned (trimmed to the fields read)."""
    return {
        "title": f"Error {code}: Gateway time-out",
        "status": code,
        "error_code": code,
        "error_name": "origin_gateway_timeout",
        "error_category": "origin",
        "cloudflare_error": True,
        "retryable": True,
        "retry_after": retry_after,
        "zone": "ods.indtech.io",
    }


def test_cloudflare_504_retry_after_is_clamped():
    """The observed 120 s advisory collapses to the cap instead of stalling the turn."""
    wait = provider_retry_after_seconds(_Err(body=_cf_origin_body(120)))
    assert wait == CLOUDFLARE_ORIGIN_RETRY_CAP_S
    assert wait is not None and wait < 120


def test_cloudflare_502_retry_after_is_clamped():
    wait = provider_retry_after_seconds(_Err(body=_cf_origin_body(60, code=502)))
    assert wait == CLOUDFLARE_ORIGIN_RETRY_CAP_S


def test_clamp_never_inflates_a_short_advisory():
    """Below the cap the provider's own number wins — the clamp is a ceiling, not a floor."""
    assert provider_retry_after_seconds(_Err(body=_cf_origin_body(5))) == 5.0


def test_cloudflare_origin_header_is_clamped_like_the_body():
    """Cloudflare authors the whole origin error page, so its ``Retry-After`` header is the same
    canned constant as the body field and must not bring the 120 s stall back."""
    err = _Err(body=_cf_origin_body(120), headers={"Retry-After": "120"})
    assert provider_retry_after_seconds(err) == CLOUDFLARE_ORIGIN_RETRY_CAP_S


def test_real_retry_after_header_is_still_authoritative():
    """A ``Retry-After`` on a response the provider wrote is a real cooldown and survives untouched,
    whether the body is provider JSON or a Cloudflare page not about the origin."""
    provider_429 = _Err(body={"error": {"type": "rate_limit_error"}}, headers={"Retry-After": "300"})
    assert provider_retry_after_seconds(provider_429) == 300.0
    not_origin = _cf_origin_body(120)
    not_origin["error_category"] = "provider"
    assert provider_retry_after_seconds(_Err(body=not_origin, headers={"Retry-After": "300"})) == 300.0


def test_non_cloudflare_body_retry_after_untouched():
    """A provider-authored 429 body keeps its long cooldown: clamping it would hot-loop the quota."""
    err = _Err(body={"error": {"retry_after": 171}})
    assert provider_retry_after_seconds(err) == 171.0


def test_cloudflare_page_about_the_provider_is_not_an_origin_error():
    """``error_category`` other than ``origin`` means Cloudflare proxied the provider's own answer;
    that cooldown is real and must not be clamped."""
    body = _cf_origin_body(120)
    body["error_category"] = "provider"
    assert is_cloudflare_origin_error(_Err(body=body)) is False
    assert provider_retry_after_seconds(_Err(body=body)) == 120.0


def test_detector_requires_the_cloudflare_marker():
    body = _cf_origin_body(120)
    del body["cloudflare_error"]
    assert is_cloudflare_origin_error(_Err(body=body)) is False


def test_absent_and_zero_cooldowns_still_return_none():
    """Regression guard: the clamp must not turn 'no cooldown' into a wait."""
    assert provider_retry_after_seconds(_Err(body=None)) is None
    assert provider_retry_after_seconds(_Err(body=_cf_origin_body(0))) is None
