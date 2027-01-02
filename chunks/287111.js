(n(323874), n(14289), n(35956));
var r = n(73153),
    l = n(839214),
    a = n(596556),
    i = n(666476),
    s = n(989145),
    o = n(215380),
    u = n(146587);
let c = [],
    d = 1,
    f = (0, l.D)(() => ({ draftsByProject: {} }));
function m(e, t, n) {
    return e.draftsByProject[t]?.[n] ?? c;
}
function h(e, t) {
    return m(f.getState(), e, t);
}
function p(e, t, n) {
    let { draftsByProject: r } = f.getState();
    f.setState({ draftsByProject: { ...r, [e]: { ...r[e], [t]: n } } });
}
function x(e, t, n, r) {
    let l = h(e, t);
    return (
        !!l.some((e) => e.localId === n) &&
        (p(
            e,
            t,
            l.map((e) => (e.localId === n ? { ...e, ...r } : e)),
        ),
        !0)
    );
}
function g(e, t) {
    (0, s.Vm)(e, t).catch((e) => {
        console.error("[conjure] attachment cleanup failed", e);
    });
}
function v(e, t) {
    (null != t.previewUrl && URL.revokeObjectURL(t.previewUrl), null != t.ref && g(e, t.ref.id));
}
function b(e, t) {
    let { deleteFromWorker: n } = t,
        { draftsByProject: r } = f.getState(),
        l = r[e];
    if (null == l) return;
    for (let t of Object.values(l))
        for (let r of t ?? c) n ? v(e, r) : null != r.previewUrl && URL.revokeObjectURL(r.previewUrl);
    let { [e]: a, ...i } = r;
    f.setState({ draftsByProject: i });
}
function y(e) {
    return u.intl.formatToPlainString(o.default.JZ59Bo, { size: (0, i.sM)((0, i.Ju)(e)) });
}
function j(e, t) {
    let n = h(e, t);
    if (0 === n.length) return [];
    for (let e of n) null != e.previewUrl && URL.revokeObjectURL(e.previewUrl);
    return (p(e, t, c), n.flatMap((e) => (null != e.ref ? [e.ref] : [])));
}
(r.h.subscribe("LOGOUT", () => {
    for (let e of Object.keys(f.getState().draftsByProject)) b(e, { deleteFromWorker: !0 });
}),
    r.h.subscribe("CONJURE_PROJECT_DELETE_SUCCESS", (e) => {
        let { projectId: t } = e;
        b(t, { deleteFromWorker: !1 });
    }),
    n.d(
        t,
        {},
        {
            G: function (e, t) {
                return f.useState((n) => m(n, e, t));
            },
            GU: h,
            RQ: function (e, t) {
                let { clarificationAnswers: n, attachments: r = [] } =
                        arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                    l = h(e, "chat"),
                    i = l.length > 0 && l.every((e) => "ready" === e.status) ? j(e, "chat") : [];
                (0, a.dv)(e, t, [...r, ...i], { queueBehindTurn: !0, clarificationAnswers: n });
            },
            XR: function (e, t, n) {
                let r = h(e, t),
                    l = r.find((e) => e.localId === n);
                null != l &&
                    (v(e, l),
                    p(
                        e,
                        t,
                        r.filter((e) => e.localId !== n),
                    ));
            },
            fD: function (e, t, n) {
                if (0 === n.length) return;
                let r = n.map((e) => {
                    let { draft: t, upload: n } = e;
                    return { draft: { ...t, localId: d++ }, upload: n };
                });
                for (let { draft: n, upload: l } of (p(e, t, [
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
                                              errorText: u.intl.string(o.default.E7dS5n),
                                          }),
                                      i.o2 - 3e5,
                                  )
                                : g(e, a.id);
                        },
                        (r) => {
                            (console.error("[conjure] attachment upload failed", r),
                                x(e, t, n.localId, { status: "error", errorText: u.intl.string(o.default["kUw/b1"]) }));
                        },
                    );
            },
            iW: y,
            lc: j,
            rh: function (e, t, n, r) {
                return (0, i.Oq)(t.size, r)
                    ? (0, s.c9)(e, t, n, r).catch((e) => {
                          if (e instanceof s.bI) return { errorText: y(r) };
                          throw e;
                      })
                    : Promise.resolve({ errorText: y(r) });
            },
            xJ: function (e, t) {
                let n = h(e, t);
                if (0 !== n.length) {
                    for (let t of n) v(e, t);
                    p(e, t, c);
                }
            },
        },
    ));
