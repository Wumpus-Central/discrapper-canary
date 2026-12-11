a.r(t);
var n = a(477900),
    i = a(582128),
    s = a(234103),
    l = a(20742),
    r = a(97808),
    o = a(778712),
    c = a(430993),
    d = a(683071),
    u = a(696208),
    x = a(192308),
    m = a(176634),
    p = a(723702),
    h = a(911408),
    v = a(750128),
    j = a(969508),
    f = a(719936),
    g = a(818348),
    k = a(146587),
    y = a(900998);
function E(e) {
    let { title: t, onClose: a, transitionState: x } = e,
        {
            components: E,
            applicationIconURL: C,
            applicationName: b,
            submissionState: w,
            error: D,
            validators: N,
            validationErrors: F,
            setValidationErrors: I,
            onSubmit: K,
        } = (0, j.uD)(e, a);
    (0, m.A)({ onPasteFiles: g.tE, onPasteBackgroundText: g.tE });
    let S = w === v.Z.IN_FLIGHT,
        T = i.useCallback(
            (e) => {
                "Enter" !== e.key ||
                    !((0, p.cX)() || (0, p.Sn)() ? e.metaKey : e.ctrlKey) ||
                    e.nativeEvent.isComposing ||
                    229 === e.nativeEvent.keyCode ||
                    (e.preventDefault(), e.repeat || S || K());
            },
            [S, K],
        );
    return (0, n.jsx)("form", {
        onSubmit: (e) => {
            (e.preventDefault(), K());
        },
        onKeyDown: T,
        children: (0, n.jsxs)(s.d, {
            transitionState: x,
            onClose: a,
            "aria-label": t,
            children: [
                (0, n.jsx)(l.rQ, {
                    leading: (0, n.jsx)(r.eu, { src: C, size: o._3.SIZE_24, "aria-label": b, className: y.In }),
                    title: t,
                    titleTextVariant: "heading-xl/semibold",
                }),
                (0, n.jsxs)(c.c, {
                    children: [
                        null != D && "" !== D
                            ? (0, n.jsx)("div", {
                                  className: y.$Q,
                                  children: (0, n.jsx)(d.w, { type: "critical", message: D, role: "alert" }),
                              })
                            : null,
                        (0, n.jsx)("div", {
                            className: y.$Q,
                            children: (0, n.jsx)(d.w, {
                                type: "warning",
                                message: k.intl.format(k.t["dSTy/w"], { applicationName: b }),
                                role: "none",
                            }),
                        }),
                        (0, n.jsx)("div", {
                            className: y.dK,
                            children: (0, n.jsx)(h.f5, {
                                modal: e,
                                validators: N,
                                validationErrors: F,
                                setValidationErrors: I,
                                children: (0, f.fD)(E),
                            }),
                        }),
                    ],
                }),
                (0, n.jsx)(u.H, {
                    actions: [
                        { variant: "secondary", text: k.intl.string(k.t["ETE/oC"]), onClick: a, autoFocus: !1 },
                        { variant: "primary", text: k.intl.string(k.t.geKm7t), loading: S, onClick: K, autoFocus: !1 },
                    ],
                    actionsFullWidth: !0,
                }),
            ],
        }),
    });
}
a.d(
    t,
    {},
    {
        default: E,
        openInteractionModal: function (e) {
            (0, x.qf)((t) => (0, n.jsx)(E, { ...t, ...e }), { stackNextByDefault: !0 });
        },
    },
);
