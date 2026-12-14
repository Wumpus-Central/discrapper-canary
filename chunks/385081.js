var l = n(149468),
    i = n(129230),
    _ = n(723702),
    u = n(260498),
    o = n(246338),
    a = n(652215);
function r(t) {
    return null == t || "" === t ? null : t.slice(0, 256);
}
function c(t) {
    let e = u.Ay.getProject(t);
    return {
        project_id: t,
        project_name: r(e?.name),
        application_id: e?.application_id ?? null,
        preview_application_id: e?.preview_application_id ?? null,
        install_scope: e?.install_scope ?? null,
    };
}
function s(t, e) {
    let n = u.Ay.getProject(t),
        l = (e ? n?.preview_guild_id : n?.guild_id) ?? null,
        i = (e ? n?.preview_application_id : n?.application_id) ?? null;
    return { guild_id: l, channel_id: null != l && null != i ? (0, o.i8)(l, i) : null };
}
n.d(
    e,
    {},
    {
        Hy: function (t, e) {
            let { location: n, code: i, message: _, details: u, isPreview: o = !0, turnId: p } = e;
            (0, l.zV)(a.HAw.CONJURE_ERRORED, {
                ...c(t),
                is_preview: o,
                ...s(t, o),
                turn_id: p ?? null,
                error_location: n,
                error_code: i,
                error_message: r(_),
                error_details: r(u),
            });
        },
        hV: function (t, e) {
            var n;
            (0, l.zV)(a.HAw.CONJURE_TURN_RESULTED, {
                ...c(t),
                ...s(t, !0),
                turn_id: e.turn_id ?? null,
                turn_result: e.result ?? null,
                turn_summary: r(e.detail ?? e.summary),
                turn_cost: e.cost_usd ?? null,
                turn_duration_ms: e.duration_ms ?? null,
                model_tier: e.model_tier ?? null,
                ...(null == (n = e.tokens)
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
        wQ: function (t, e) {
            let n = u.Ay.getProject(t);
            i.default.track(a.HAw.CONJURE_BUILDER_OPENED, {
                project_id: t,
                entry_point: e,
                is_owner: null != n ? (0, u.PV)(n) : null,
                install_scope: n?.install_scope ?? null,
                client_platform: (0, _.m0)() ? "android" : (0, _.un)() ? "ios" : (0, _.xl)() ? "desktop" : "web",
            });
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
        yJ: function (t, e) {
            let { entryPoint: n, publishState: i, surface: _, installScope: o } = e,
                r = u.Ay.getProject(t);
            (0, l.zV)(a.HAw.CONJURE_PUBLISH_ACTION_CLICKED, {
                project_id: t,
                application_id: r?.application_id ?? null,
                ...("user" === o ? { guild_id: null, channel_id: null } : s(t, !1)),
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
                install_scope: o,
                action: "publish",
            });
        },
    },
);
