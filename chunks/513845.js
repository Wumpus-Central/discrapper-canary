var E = i(620632),
    n = i(73153),
    p = i(457827),
    _ = i(95701),
    c = i(260498),
    u = i(951178),
    r = i(519325),
    a = i(802905),
    o = i(135477),
    d = i(754027),
    s = i(652215);
function h(t, e) {
    r.A.reloadAppFrames(t, e);
}
function f(t) {
    let e = c.Ay.getProject(t)?.preview_application_id;
    if (null != e) for (let t of (0, d.Mm)(e)) (0, p.r)(t.id);
}
function l(t) {
    a.A.isPaused(t) && n.h.dispatch({ type: "CONJURE_PREVIEW_PAUSED_SET", projectId: t, paused: !1 });
}
i.d(
    e,
    {},
    {
        BD: function (t) {
            let e = c.Ay.getProject(t);
            null != e && (h(e.application_id, { refresh: !0 }), (0, u._7)(e) && h(e.preview_application_id ?? null));
        },
        CN: async function (t) {
            let { body: e } = await E.Bo.post({ url: s.Rsh.CONJURE_PROJECT_PREVIEW_DM(t), rejectWithError: !0 }),
                i = (0, _.UE)(e);
            return (n.h.dispatch({ type: "CHANNEL_CREATE", channel: i }), i.id);
        },
        GG: function (t) {
            n.h.dispatch({ type: "CONJURE_BUILDER_PREVIEW_MOBILE_SET", enabled: t });
        },
        HV: function (t) {
            n.h.dispatch({ type: "CONJURE_BUILDER_PREVIEW_APPLICATION_SET", applicationId: t });
        },
        Lw: function (t) {
            n.h.dispatch({ type: "CONJURE_BUILDER_PREVIEW_LANDSCAPE_SET", landscape: t });
        },
        R2: h,
        T5: function (t) {
            (0, o.Td)(t) && l(t);
        },
        _j: l,
        di: function (t, e) {
            (n.h.dispatch({ type: "CONJURE_PREVIEW_PAUSED_SET", projectId: t, paused: !0 }), (0, p.r)(e), f(t));
        },
        rO: f,
        vX: function (t, e) {
            n.h.dispatch({ type: "CONJURE_GAME_CAPTURE_SELECT", projectId: t, captureId: e });
        },
    },
);
