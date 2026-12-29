var e = _(149468),
    l = _(129230),
    u = _(723702),
    i = _(260498),
    o = _(246338),
    r = _(652215);
function a(n) {
    return null == n || "" === n ? null : n.slice(0, 256);
}
function c(n) {
    let t = i.Ay.getProject(n);
    return {
        project_id: n,
        project_name: a(t?.name),
        application_id: t?.application_id ?? null,
        preview_application_id: t?.preview_application_id ?? null,
        install_scope: t?.install_scope ?? null,
    };
}
function s(n, t) {
    let _ = i.Ay.getProject(n),
        e = (t ? _?.preview_guild_id : _?.guild_id) ?? null,
        l = (t ? _?.preview_application_id : _?.application_id) ?? null;
    return { guild_id: e, channel_id: null != e && null != l ? (0, o.i8)(e, l) : null };
}
function p() {
    return (0, u.m0)() ? "android" : (0, u.un)() ? "ios" : (0, u.xl)() ? "desktop" : "web";
}
function d(n, t, _) {
    let e = i.Ay.getProject(n);
    return {
        project_id: n,
        session_id: _,
        entry_point: t,
        is_owner: null != e ? (0, i.PV)(e) : null,
        install_scope: e?.install_scope ?? null,
        client_platform: p(),
    };
}
_.d(
    t,
    {},
    {
        BY: p,
        Hy: function (n, t) {
            let { location: _, code: l, message: u, details: i, isPreview: o = !0, turnId: p } = t;
            (0, e.zV)(r.HAw.CONJURE_ERRORED, {
                ...c(n),
                is_preview: o,
                ...s(n, o),
                turn_id: p ?? null,
                error_location: _,
                error_code: l,
                error_message: a(u),
                error_details: a(i),
            });
        },
        fQ: function (n, t, _, e) {
            l.default.track(
                r.HAw.CONJURE_BUILDER_SESSION_ENDED,
                { ...d(n, t, _), ...e },
                { flush: "background" === e.close_reason || "pagehide" === e.close_reason },
            );
        },
        hV: function (n, t) {
            var _;
            (0, e.zV)(r.HAw.CONJURE_TURN_RESULTED, {
                ...c(n),
                ...s(n, !0),
                turn_id: t.turn_id ?? null,
                turn_result: t.result ?? null,
                turn_summary: a(t.detail ?? t.summary),
                turn_cost: t.cost_usd ?? null,
                turn_duration_ms: t.duration_ms ?? null,
                model_tier: t.model_tier ?? null,
                ...(null == (_ = t.tokens)
                    ? {
                          turn_input_tokens: null,
                          turn_output_tokens: null,
                          turn_cache_write_tokens: null,
                          turn_cache_read_tokens: null,
                          turn_total_tokens: null,
                      }
                    : {
                          turn_input_tokens: _.input_tokens,
                          turn_output_tokens: _.output_tokens,
                          turn_cache_write_tokens: _.cache_creation_input_tokens,
                          turn_cache_read_tokens: _.cache_read_input_tokens,
                          turn_total_tokens:
                              _.input_tokens +
                              _.output_tokens +
                              _.cache_creation_input_tokens +
                              _.cache_read_input_tokens,
                      }),
            });
        },
        wQ: function (n, t, _) {
            l.default.track(r.HAw.CONJURE_BUILDER_OPENED, d(n, t, _));
        },
        xf: {
            BUILD_FAILED: "BUILD_FAILED",
            HEALTHCHECK_FAILED: "HEALTHCHECK_FAILED",
            AGENT_ERROR: "AGENT_ERROR",
            PUBLISH_FAILED: "PUBLISH_FAILED",
            WS_OPEN_FAILED: "WS_OPEN_FAILED",
            SEND_FAILED: "SEND_FAILED",
            RUNTIME_FRAME_ERROR: "RUNTIME_FRAME_ERROR",
            RUNTIME_WORKER_ERROR: "RUNTIME_WORKER_ERROR",
        },
        yJ: function (n, t) {
            let { entryPoint: _, publishState: l, surface: u, installScope: o } = t,
                a = i.Ay.getProject(n);
            (0, e.zV)(r.HAw.CONJURE_PUBLISH_ACTION_CLICKED, {
                project_id: n,
                application_id: a?.application_id ?? null,
                ...("user" === o ? { guild_id: null, channel_id: null } : s(n, !1)),
                entry_point: _,
                publish_state:
                    null == l
                        ? null
                        : "nothing_built" === l || "not_live" === l
                          ? "unpublished"
                          : "live_outdated" === l
                            ? "changes"
                            : "up_to_date",
                surface: u,
                install_scope: o,
                action: "publish",
            });
        },
    },
);
