var l = n(149468),
    i = n(129230),
    _ = n(723702),
    u = n(260498),
    a = n(246338),
    o = n(652215);
function r(e) {
    return null == e || "" === e ? null : e.slice(0, 256);
}
function s(e) {
    let t = u.Ay.getProject(e);
    return {
        project_id: e,
        project_name: r(t?.name),
        application_id: t?.application_id ?? null,
        preview_application_id: t?.preview_application_id ?? null,
        install_scope: t?.install_scope ?? null,
    };
}
function c(e, t) {
    let n = u.Ay.getProject(e),
        l = (t ? n?.preview_guild_id : n?.guild_id) ?? null,
        i = (t ? n?.preview_application_id : n?.application_id) ?? null;
    return { guild_id: l, channel_id: null != l && null != i ? (0, a.i8)(l, i) : null };
}
function p(e, t, n) {
    let l = u.Ay.getProject(e);
    return {
        project_id: e,
        session_id: n,
        entry_point: t,
        is_owner: null != l ? (0, u.PV)(l) : null,
        install_scope: l?.install_scope ?? null,
        client_platform: (0, _.m0)() ? "android" : (0, _.un)() ? "ios" : (0, _.xl)() ? "desktop" : "web",
    };
}
n.d(
    t,
    {},
    {
        Hy: function (e, t) {
            let { location: n, code: i, message: _, details: u, isPreview: a = !0, turnId: p } = t;
            (0, l.zV)(o.HAw.CONJURE_ERRORED, {
                ...s(e),
                is_preview: a,
                ...c(e, a),
                turn_id: p ?? null,
                error_location: n,
                error_code: i,
                error_message: r(_),
                error_details: r(u),
            });
        },
        fQ: function (e, t, n, l) {
            i.default.track(
                o.HAw.CONJURE_BUILDER_SESSION_ENDED,
                { ...p(e, t, n), ...l },
                { flush: "background" === l.close_reason || "pagehide" === l.close_reason },
            );
        },
        hV: function (e, t) {
            var n;
            (0, l.zV)(o.HAw.CONJURE_TURN_RESULTED, {
                ...s(e),
                ...c(e, !0),
                turn_id: t.turn_id ?? null,
                turn_result: t.result ?? null,
                turn_summary: r(t.detail ?? t.summary),
                turn_cost: t.cost_usd ?? null,
                turn_duration_ms: t.duration_ms ?? null,
                model_tier: t.model_tier ?? null,
                ...(null == (n = t.tokens)
                    ? {
                          turn_input_tokens: null,
                          turn_output_tokens: null,
                          turn_cache_write_tokens: null,
                          turn_cache_read_tokens: null,
                          turn_total_tokens: null,
                      }
                    : {
                          turn_input_tokens: n.input_tokens,
                          turn_output_tokens: n.output_tokens,
                          turn_cache_write_tokens: n.cache_creation_input_tokens,
                          turn_cache_read_tokens: n.cache_read_input_tokens,
                          turn_total_tokens:
                              n.input_tokens +
                              n.output_tokens +
                              n.cache_creation_input_tokens +
                              n.cache_read_input_tokens,
                      }),
            });
        },
        wQ: function (e, t, n) {
            i.default.track(o.HAw.CONJURE_BUILDER_OPENED, p(e, t, n));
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
        yJ: function (e, t) {
            let { entryPoint: n, publishState: i, surface: _, installScope: a } = t,
                r = u.Ay.getProject(e);
            (0, l.zV)(o.HAw.CONJURE_PUBLISH_ACTION_CLICKED, {
                project_id: e,
                application_id: r?.application_id ?? null,
                ...("user" === a ? { guild_id: null, channel_id: null } : c(e, !1)),
                entry_point: n,
                publish_state:
                    null == i
                        ? null
                        : "nothing_built" === i || "not_live" === i
                          ? "unpublished"
                          : "live_outdated" === i
                            ? "changes"
                            : "up_to_date",
                surface: _,
                install_scope: a,
                action: "publish",
            });
        },
    },
);
