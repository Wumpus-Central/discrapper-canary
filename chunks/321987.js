var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(855986),
    o = n(821609),
    d = n(234103),
    c = n(20742),
    u = n(430993),
    _ = n(364840),
    E = n(696208),
    A = n(726249),
    f = n(540999),
    h = n(652215),
    I = n(792996),
    p = n(467793);
n.d(
    t,
    {},
    {
        $: function (e) {
            let { children: t, removeChildWrapper: n, wrapperClassName: r } = e;
            (0, A.HU)({ location: I.intl.string(I.t["3S2494"]) });
            let a = (0, l.bG)([f.A], () => f.A.isDeveloper) ? "92px" : void 0;
            return (0, i.jsx)(o.N, {
                theme: h.NJ8.DARK,
                children: (e) =>
                    (0, i.jsx)("div", {
                        className: s()(e, p.Y, r),
                        style: { marginBottom: a },
                        children: !0 === n ? t : (0, i.jsx)("div", { className: p.Q, children: t }),
                    }),
            });
        },
        f: function (e) {
            let { hideHeader: t, "aria-label": n, ...a } = e,
                s = (0, i.jsx)(r.Fragment, {}, "controls");
            return (0, i.jsxs)(d.d, {
                ...a,
                onClose: () => Promise.resolve(a.onClose?.()),
                "aria-label": n ?? a.title,
                children: [
                    t ? null : (0, i.jsx)(c.rQ, { title: a.title ?? "", subtitle: a.subtitle }),
                    (0, i.jsx)(u.c, { controls: s, children: a.children }),
                    (0, i.jsx)(_.j, { children: a.preview }),
                    (0, i.jsx)(E.H, {
                        leading: a.actionBarInput,
                        actions: a.actions ?? [],
                        actionsFullWidth: null == a.actionBarInput,
                    }),
                ],
            });
        },
    },
);
