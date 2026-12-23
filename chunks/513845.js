var n = i(620632),
    E = i(73153),
    p = i(457827),
    u = i(95701),
    _ = i(260498),
    c = i(951178),
    r = i(519325),
    a = i(802905),
    d = i(357858),
    o = i(754027),
    s = i(652215);
function l(t, e) {
    r.A.reloadAppFrames(t, e);
}
function h(t) {
    let e = _.Ay.getProject(t)?.preview_application_id;
    if (null == e) return;
    for (let t of (0, o.Mm)(e)) (0, p.r)(t.id);
    let i = (0, o.Th)(e);
    null != i && (0, p.r)(i.id);
}
function f(t) {
    a.A.isPaused(t) && E.h.dispatch({ type: "CONJURE_PREVIEW_PAUSED_SET", projectId: t, paused: !1 });
}
i.d(
    e,
    {},
    {
        BD: function (t) {
            let e = _.Ay.getProject(t);
            null != e && (l(e.application_id, { refresh: !0 }), (0, c._7)(e) && l(e.preview_application_id ?? null));
        },
        CN: async function (t) {
            let { body: e } = await n.Bo.post({ url: s.Rsh.CONJURE_PROJECT_PREVIEW_DM(t), rejectWithError: !0 }),
                i = (0, u.UE)(e);
            return (E.h.dispatch({ type: "CHANNEL_CREATE", channel: i }), i.id);
        },
        GG: function (t) {
            E.h.dispatch({ type: "CONJURE_BUILDER_PREVIEW_MOBILE_SET", enabled: t });
        },
        HV: function (t) {
            E.h.dispatch({ type: "CONJURE_BUILDER_PREVIEW_APPLICATION_SET", applicationId: t });
        },
        Lw: function (t) {
            E.h.dispatch({ type: "CONJURE_BUILDER_PREVIEW_LANDSCAPE_SET", landscape: t });
        },
        R2: l,
        T5: function (t) {
            (0, d.Td)(t) && f(t);
        },
        _j: f,
        di: function (t, e) {
            (E.h.dispatch({ type: "CONJURE_PREVIEW_PAUSED_SET", projectId: t, paused: !0 }), (0, p.r)(e), h(t));
        },
        rO: h,
        vX: function (t, e) {
            E.h.dispatch({ type: "CONJURE_GAME_CAPTURE_SELECT", projectId: t, captureId: e });
        },
    },
);
