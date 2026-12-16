(n(323874), n(14289), n(35956));
var r = n(73153),
    l = n(839214),
    a = n(596556),
    i = n(666476),
    o = n(989145),
    s = n(258576),
    u = n(146587);
let c = 221552 == n.j ? 3e5 : null,
    d = [],
    f = 1,
    m = (0, l.D)(() => ({ draftsByProject: {} }));
function p(e, t, n) {
    return e.draftsByProject[t]?.[n] ?? d;
}
function h(e, t) {
    return p(m.getState(), e, t);
}
function g(e, t, n) {
    let { draftsByProject: r } = m.getState();
    m.setState({ draftsByProject: { ...r, [e]: { ...r[e], [t]: n } } });
}
function x(e, t, n, r) {
    let l = h(e, t);
    return (
        !!l.some((e) => e.localId === n) &&
        (g(
            e,
            t,
            l.map((e) => (e.localId === n ? { ...e, ...r } : e)),
        ),
        !0)
    );
}
function v(e, t) {
    (0, o.Vm)(e, t).catch((e) => {
        console.error("[conjure] attachment cleanup failed", e);
    });
}
function b(e, t) {
    (null != t.previewUrl && URL.revokeObjectURL(t.previewUrl), null != t.ref && v(e, t.ref.id));
}
function y(e, t) {
    let { deleteFromWorker: n } = t,
        { draftsByProject: r } = m.getState(),
        l = r[e];
    if (null == l) return;
    for (let t of Object.values(l))
        for (let r of t ?? d) n ? b(e, r) : null != r.previewUrl && URL.revokeObjectURL(r.previewUrl);
    let { [e]: a, ...i } = r;
    m.setState({ draftsByProject: i });
}
function j(e) {
    return u.intl.formatToPlainString(s.default.JZ59Bo, { size: (0, i.sM)((0, i.Ju)(e)) });
}
function w(e, t) {
    let n = h(e, t);
    if (0 === n.length) return [];
    for (let e of n) null != e.previewUrl && URL.revokeObjectURL(e.previewUrl);
    return (g(e, t, d), n.flatMap((e) => (null != e.ref ? [e.ref] : [])));
}
(r.h.subscribe("LOGOUT", () => {
    for (let e of Object.keys(m.getState().draftsByProject)) y(e, { deleteFromWorker: !0 });
}),
    r.h.subscribe("CONJURE_PROJECT_DELETE_SUCCESS", (e) => {
        let { projectId: t } = e;
        y(t, { deleteFromWorker: !1 });
    }),
    n.d(
        t,
        {},
        {
            G: function (e, t) {
                return m.useState((n) => p(n, e, t));
            },
            GU: h,
            RQ: function (e, t) {
                let { clarificationAnswers: n, attachments: r = [] } =
                        arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                    l = h(e, "chat"),
                    i = l.length > 0 && l.every((e) => "ready" === e.status) ? w(e, "chat") : [];
                (0, a.dv)(e, t, [...r, ...i], { queueBehindTurn: !0, clarificationAnswers: n });
            },
            XR: function (e, t, n) {
                let r = h(e, t),
                    l = r.find((e) => e.localId === n);
                null != l &&
                    (b(e, l),
                    g(
                        e,
                        t,
                        r.filter((e) => e.localId !== n),
                    ));
            },
            fD: function (e, t, n) {
                if (0 === n.length) return;
                let r = n.map((e) => {
                    let { draft: t, upload: n } = e;
                    return { draft: { ...t, localId: f++ }, upload: n };
                });
                for (let { draft: n, upload: l } of (g(e, t, [
                    ...h(e, t),
                    ...r.map((e) => {
                        let { draft: t } = e;
                        return t;
                    }),
                ]),
                r))
                    l?.().then(
                        (r) => {
                            if ("errorText" in r)
                                return void x(e, t, n.localId, { status: "error", errorText: r.errorText });
                            let { converted: l, ...a } = r;
                            x(e, t, n.localId, { ...l, status: "ready", ref: a })
                                ? setTimeout(
                                      () =>
                                          x(e, t, n.localId, {
                                              status: "error",
                                              errorText: u.intl.string(s.default.E7dS5n),
                                          }),
                                      i.o2 - c,
                                  )
                                : v(e, a.id);
                        },
                        (r) => {
                            (console.error("[conjure] attachment upload failed", r),
                                x(e, t, n.localId, { status: "error", errorText: u.intl.string(s.default["kUw/b1"]) }));
                        },
                    );
            },
            iW: j,
            lc: w,
            rh: function (e, t, n, r) {
                return (0, i.Oq)(t.size, r)
                    ? (0, o.c9)(e, t, n, r).catch((e) => {
                          if (e instanceof o.bI) return { errorText: j(r) };
                          throw e;
                      })
                    : Promise.resolve({ errorText: j(r) });
            },
            xJ: function (e, t) {
                let n = h(e, t);
                if (0 !== n.length) {
                    for (let t of n) b(e, t);
                    g(e, t, d);
                }
            },
        },
    ));
