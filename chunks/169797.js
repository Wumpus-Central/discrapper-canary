var l = n(477900),
    r = n(582128),
    i = n(503698),
    a = n.n(i),
    s = n(20742),
    u = n(364840),
    o = n(331322),
    c = n(234103),
    d = n(231723),
    p = n(430993),
    h = n(632088),
    f = n(500380),
    m = n(956956),
    C = n(820287),
    y = n(708791),
    E = n(981036),
    _ = n(725836),
    g = n(682689),
    S = n(520149),
    I = n(56763),
    A = n(652215),
    x = n(126223);
function P(e) {
    let {
            gradientColor: t,
            title: n,
            headerBadgeVariant: i = "expressive",
            headerBadgeText: a,
            headerBadgeIcon: u,
            countryCode: o,
            relocationCountryCode: c,
            ...d
        } = e,
        p = r.useCallback(
            () => (null == o ? null : (0, l.jsx)("img", { alt: "", className: x.bI, src: (0, f.t)(o) })),
            [o],
        ),
        h = r.useMemo(() => {
            if (null != a) return { icon: u, type: { text: a ?? "" }, variant: i };
        }, [a, u, i]),
        C = null != o && null != c,
        y = r.useMemo(() => {
            if (!C && null != o) return { text: (0, m.j7)((0, m.ni)(o)), leadingIcon: p };
        }, [C, o, p]);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(s.rQ, {
                ...d,
                badge: h,
                badgePosition: "end",
                gradientColor: t,
                titleTextVariant: "heading-lg/semibold",
                alignCenter: !1,
                title: n,
                subtitle: y,
            }),
            C && (0, l.jsx)(S.w, { countryCode: o, relocationCountryCode: c }),
        ],
    });
}
let v = { top: 16, bottom: 8 };
function R(e) {
    let { onBackClick: t, primaryButtonProps: n, portalClassName: i, stripeExpressCheckoutComponent: s } = e,
        { variant: c } = n,
        { setCheckoutFooterContentNode: d } = (0, _.ck)(),
        { isExpressCheckoutEnabledForFooter: p, shouldExpressCheckoutBeVisible: h } = (0, g.t4)((e) => {
            let t = e.getExpressCheckoutVisibilityState();
            return {
                isExpressCheckoutEnabledForFooter: t.isExpressCheckoutEnabledForFooter,
                shouldExpressCheckoutBeVisible: t.shouldExpressCheckoutBeVisible,
            };
        }),
        f = (0, l.jsx)(E.p, { ...n, variant: c ?? "active", autoFocus: !0 }),
        m = p && null != s,
        S = m && h,
        I = null != t,
        {
            direction: A,
            align: P,
            justify: R,
        } = r.useMemo(() => {
            let e = "end";
            return (
                I && !S && (e = "space-between"),
                { direction: S ? "vertical" : "horizontal", align: S ? "stretch" : "center", justify: e }
            );
        }, [I, S]),
        T = I ? (0, l.jsx)(C.A, { onClick: t }) : null;
    return (0, l.jsxs)(u.j, {
        children: [
            (0, l.jsx)("div", { ref: d, className: a()(x.K4, i) }),
            (0, l.jsxs)(o.B, {
                direction: A,
                align: P,
                justify: R,
                fullWidth: !0,
                padding: { ...v, bottom: S ? 8 : v.bottom },
                children: [
                    S ? null : T,
                    S ? (0, l.jsx)(y.rI, {}) : null,
                    m ? (0, l.jsx)(y.Zr, { stripeExpressCheckoutComponent: s, fallbackComponent: f }) : f,
                    S && null != T ? (0, l.jsx)("div", { className: x.aY, children: T }) : null,
                ],
            }),
        ],
    });
}
function T(e) {
    let { className: t } = e;
    return (0, l.jsx)("div", { className: a()(x.g4, t), children: (0, l.jsx)(I.I, {}) });
}
function b(e) {
    let { children: t, size: n = "md", maxHeight: r = "viewport", isModalContentLoading: i, ...a } = e;
    return (0, l.jsx)(_.e0, {
        children: (0, l.jsx)(c.d, {
            size: n,
            ...a,
            maxHeight: r,
            contentOutsideContainer: (0, l.jsx)(h.A, {}),
            children: i ? (0, l.jsx)(T, {}) : t,
        }),
    });
}
n.d(
    t,
    {},
    {
        DJ: T,
        Jg: b,
        KT: function () {
            return (0, l.jsx)(b, {
                transitionState: d.ip.ENTERED,
                onClose: A.tEg,
                size: "md",
                isModalContentLoading: !0,
            });
        },
        lo: R,
        oH: function (e) {
            let {
                title: t,
                gradientColor: n = "purple",
                countryCode: r,
                relocationCountryCode: i,
                headerBadgeText: a,
                headerBadgeIcon: s,
                onBackClick: u,
                primaryButtonProps: o,
                children: d,
                ...h
            } = e;
            return (0, l.jsx)(_.e0, {
                children: (0, l.jsxs)(c.d, {
                    ...h,
                    children: [
                        (0, l.jsx)(P, {
                            gradientColor: n,
                            title: t,
                            countryCode: r,
                            relocationCountryCode: i,
                            headerBadgeText: a,
                            headerBadgeIcon: s,
                        }),
                        (0, l.jsx)(p.c, { children: d }),
                        (0, l.jsx)(R, { onBackClick: u, primaryButtonProps: o }),
                    ],
                }),
            });
        },
        s3: P,
    },
);
