n.d(t, { A: () => I });
var l = n(477900),
    a = n(582128),
    r = n(503698),
    s = n.n(r),
    i = n(834730),
    u = n(847374),
    o = n(320448),
    d = n(939249),
    c = n(866665),
    m = n(738188),
    f = n(256905),
    h = n(922329),
    x = n(919790),
    k = n(463660),
    p = n(115982),
    g = n(855986),
    j = n(778712),
    _ = n(730134),
    b = n(287809),
    v = n(427262),
    y = n(258576),
    w = n(146587),
    S = n(59678);
function N(e) {
    let { userId: t } = e,
        n = (0, g.bG)([b.default], () => b.default.getUser(t), [t]),
        a = (0, v.tx)(n);
    if (null == n || null == a) return null;
    let r = w.intl.formatToPlainString(y.default["664n2O"], { name: a });
    return (0, l.jsx)(c.m, {
        text: r,
        ariaHidden: !0,
        children: (0, l.jsx)("span", {
            className: S.jz,
            role: "img",
            "aria-label": r,
            children: (0, l.jsx)(_.A, { user: n, size: j._3.SIZE_16, "aria-hidden": !0 }),
        }),
    });
}
var C = n(60160),
    A = n(162052);
function I(e) {
    let { projectId: t, node: n, active: r = !1 } = e,
        [f, h] = a.useState(!1),
        k = a.useId(),
        g = a.useCallback(() => h((e) => !e), []),
        j = (0, p.WQ)(n),
        _ = n.detail,
        b = "failed" === n.status ? "text-feedback-critical" : "text-muted",
        v = "text-muted" === b,
        I = r && v ? "none" : f && v ? "currentColor" : b,
        E = s()(S.iq, { [A.Hz]: r && v }),
        $ = "body-md/normal",
        T = "body-sm/normal",
        B = null != t ? n.screenshots : [],
        D = null != t ? n.attachments : [];
    if (0 === _.length && 0 === B.length && 0 === D.length)
        return (0, l.jsx)("li", {
            "data-step-kind": n.labelKey ?? "step",
            "data-conjure-entrance": !0,
            className: S.Dx,
            children: (0, l.jsx)(i.E, {
                tag: "div",
                variant: $,
                color: I,
                selectable: !0,
                className: E,
                children: (0, l.jsx)(C.A, { text: j, variant: $, prose: !0 }),
            }),
        });
    let W = f ? u.ChevronSmallDownIcon : o.ChevronSmallRightIcon;
    return (0, l.jsxs)("li", {
        "data-step-kind": n.labelKey ?? "step",
        "data-conjure-entrance": !0,
        className: S.Dx,
        children: [
            (0, l.jsxs)(d.D, {
                tag: "div",
                className: S.kG,
                "aria-expanded": f,
                "aria-controls": k,
                "aria-label": w.intl.formatToPlainString(y.default["KE1KI+"], { step: j }),
                onClick: g,
                children: [
                    (0, l.jsx)(i.E, {
                        tag: "span",
                        variant: $,
                        color: I,
                        className: E,
                        children: (0, l.jsx)(C.A, { text: j, variant: $, prose: !0 }),
                    }),
                    (0, l.jsx)(W, { size: "xs", color: "currentColor", className: S.Ue }),
                ],
            }),
            (0, l.jsxs)("div", {
                id: k,
                hidden: !f,
                "data-conjure-entrance": !0,
                className: S.yJ,
                children: [
                    _.map((e, t) => {
                        let a = n.detailDrivenBy[t],
                            u = n.detailError[t] ?? null;
                        return (0, l.jsxs)(
                            "div",
                            {
                                className: S.l6,
                                children: [
                                    (0, l.jsx)(i.E, {
                                        tag: "div",
                                        variant: T,
                                        color: r && v ? "none" : "text-muted",
                                        selectable: !0,
                                        className: s()({ [A.Hz]: r && v }),
                                        children: (0, l.jsx)(C.A, { text: e, variant: T }),
                                    }),
                                    null != a ? (0, l.jsx)(N, { userId: a }) : null,
                                    null != u
                                        ? (0, l.jsx)(c.m, {
                                              text: u,
                                              ariaHidden: !0,
                                              children: (0, l.jsx)("span", {
                                                  className: S.n9,
                                                  role: "img",
                                                  "aria-label": u,
                                                  children: (0, l.jsx)(m.WarningIcon, {
                                                      size: "xs",
                                                      color: "currentColor",
                                                  }),
                                              }),
                                          })
                                        : null,
                                ],
                            },
                            t,
                        );
                    }),
                    null != t && B.length > 0
                        ? (0, l.jsx)("div", {
                              className: S.y8,
                              children: B.map((e) => (0, l.jsx)(M, { projectId: t, screenshotId: e }, e)),
                          })
                        : null,
                    null != t && D.length > 0 ? (0, l.jsx)(x.A, { projectId: t, attachments: D }) : null,
                ],
            }),
        ],
    });
}
function E() {}
function M(e) {
    let { projectId: t, screenshotId: n } = e,
        [r, s] = a.useState(null),
        [i, u] = a.useState(!1);
    a.useEffect(() => {
        let e = !1;
        return (
            (0, k.aF)(t, n).then(
                (t) => {
                    e || s(t);
                },
                () => {
                    e || u(!0);
                },
            ),
            () => {
                e = !0;
            }
        );
    }, [t, n]);
    let o = w.intl.string(y.default["5kjnI/"]),
        d = a.useCallback(() => {
            (0, k.aF)(t, n).then((e) => {
                (0, f.R)({
                    items: [{ type: "IMAGE", url: e, alt: o }],
                    startingIndex: 0,
                    shouldHideMediaOptions: !0,
                    location: "ConjureChat",
                });
            }, E);
        }, [t, n, o]);
    return i ? null : (0, l.jsx)(h.n, { name: o, thumbSrc: r, ariaLabel: o, onClick: d, onThumbError: () => u(!0) });
}
