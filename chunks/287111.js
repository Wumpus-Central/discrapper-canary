(r(323874), r(14289), r(35956));
var n = r(73153),
    a = r(839214),
    l = r(540665),
    i = r(666476),
    o = r(989145),
    s = r(258576),
    c = r(792996);
let u = [],
    d = 1,
    f = (0, a.D)(() => ({ draftsByProject: {} }));
function m(e, t, r) {
    return e.draftsByProject[t]?.[r] ?? u;
}
function p(e, t) {
    return m(f.getState(), e, t);
}
function h(e, t, r) {
    let { draftsByProject: n } = f.getState();
    f.setState({ draftsByProject: { ...n, [e]: { ...n[e], [t]: r } } });
}
function g(e, t, r, n) {
    let a = p(e, t);
    return (
        !!a.some((e) => e.localId === r) &&
        (h(
            e,
            t,
            a.map((e) => (e.localId === r ? { ...e, ...n } : e)),
        ),
        !0)
    );
}
function x(e, t) {
    (0, o.Vm)(e, t).catch((e) => {
        console.error("[conjure] attachment cleanup failed", e);
    });
}
function b(e, t) {
    (null != t.previewUrl && URL.revokeObjectURL(t.previewUrl), null != t.ref && x(e, t.ref.id));
}
function v(e, t) {
    let { deleteFromWorker: r } = t,
        { draftsByProject: n } = f.getState(),
        a = n[e];
    if (null == a) return;
    for (let t of Object.values(a))
        for (let n of t ?? u) r ? b(e, n) : null != n.previewUrl && URL.revokeObjectURL(n.previewUrl);
    let { [e]: l, ...i } = n;
    f.setState({ draftsByProject: i });
}
function j(e) {
    return c.intl.formatToPlainString(s.default.JZ59Bo, { size: (0, i.sM)((0, i.Ju)(e)) });
}
function y(e, t) {
    let r = p(e, t);
    if (0 === r.length) return [];
    for (let e of r) null != e.previewUrl && URL.revokeObjectURL(e.previewUrl);
    return (h(e, t, u), r.flatMap((e) => (null != e.ref ? [e.ref] : [])));
}
(n.h.subscribe("LOGOUT", () => {
    for (let e of Object.keys(f.getState().draftsByProject)) v(e, { deleteFromWorker: !0 });
}),
    n.h.subscribe("CONJURE_PROJECT_DELETE_SUCCESS", (e) => {
        let { projectId: t } = e;
        v(t, { deleteFromWorker: !1 });
    }),
    r.d(
        t,
        {},
        {
            G: function (e, t) {
                return f.useState((r) => m(r, e, t));
            },
            GU: p,
            RQ: function (e, t) {
                let { clarificationAnswers: r, attachments: n = [] } =
                        arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                    a = p(e, "chat"),
                    i = a.length > 0 && a.every((e) => "ready" === e.status) ? y(e, "chat") : [];
                (0, l.dv)(e, t, [...n, ...i], { clarificationAnswers: r });
            },
            XR: function (e, t, r) {
                let n = p(e, t),
                    a = n.find((e) => e.localId === r);
                null != a &&
                    (b(e, a),
                    h(
                        e,
                        t,
                        n.filter((e) => e.localId !== r),
                    ));
            },
            fD: function (e, t, r) {
                if (0 === r.length) return;
                let n = r.map((e) => {
                    let { draft: t, upload: r } = e;
                    return { draft: { ...t, localId: d++ }, upload: r };
                });
                for (let { draft: r, upload: a } of (h(e, t, [
                    ...p(e, t),
                    ...n.map((e) => {
                        let { draft: t } = e;
                        return t;
                    }),
                ]),
                n))
                    a?.().then(
                        (n) => {
                            if ("errorText" in n)
                                return void g(e, t, r.localId, { status: "error", errorText: n.errorText });
                            let { converted: a, ...l } = n;
                            g(e, t, r.localId, { ...a, status: "ready", ref: l })
                                ? setTimeout(
                                      () =>
                                          g(e, t, r.localId, {
                                              status: "error",
                                              errorText: c.intl.string(s.default.E7dS5n),
                                          }),
                                      i.o2 - 3e5,
                                  )
                                : x(e, l.id);
                        },
                        (n) => {
                            (console.error("[conjure] attachment upload failed", n),
                                g(e, t, r.localId, { status: "error", errorText: c.intl.string(s.default["kUw/b1"]) }));
                        },
                    );
            },
            iW: j,
            lc: y,
            rh: function (e, t, r, n) {
                return (0, i.Oq)(t.size, n)
                    ? (0, o.c9)(e, t, r, n).catch((e) => {
                          if (e instanceof o.bI) return { errorText: j(n) };
                          throw e;
                      })
                    : Promise.resolve({ errorText: j(n) });
            },
            xJ: function (e, t) {
                let r = p(e, t);
                if (0 !== r.length) {
                    for (let t of r) b(e, t);
                    h(e, t, u);
                }
            },
        },
    ));
