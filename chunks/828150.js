n.d(t, { A: () => x });
var i = n(477900),
    l = n(582128),
    r = n(329921),
    a = n(834730),
    o = n(28863),
    s = n(939249),
    c = n(429913),
    u = n(183555),
    d = n(633075),
    f = n(280272),
    m = n(573238),
    h = n(342442),
    S = n(855986),
    g = n(287809),
    N = n(419731),
    E = n(851767);
let T = [];
var k = n(946356),
    I = n(518477),
    W = n(229231),
    p = n(146587),
    j = n(482007);
function w(e) {
    let { children: t } = e;
    return (0, i.jsxs)(k.A.Overlay, {
        className: j.Uq,
        children: [
            (0, i.jsx)(r.N, { className: j.Pf }),
            (0, i.jsx)(a.E, { variant: "body-xs/medium", className: j.$h, children: t }),
        ],
    });
}
function x(e) {
    let t,
        { user: n, onOpenProfile: r, includeWishlist: a = !0, exposureLocation: k = "UserProfilePopout" } = e,
        { trackUserProfileAction: x } = (0, u.NJ)(),
        { hasNewWishlistItems: A, newWishlistItemCount: C, shouldLogWidgetExposure: P } = (0, m.A)(n),
        R =
            ((t = (0, f.jq)()?.enabled === !0),
            (0, S.yK)(
                [E.A, g.default],
                () =>
                    t && n.id !== g.default.getCurrentUser()?.id
                        ? (0, N.QR)(E.A.getWidgets(n.id), E.A.getProfileReadStateSectionAckedAt(n.id, h.o.WIDGETS))
                        : T,
                [n, t],
            )),
        _ = (function (e) {
            let t = l.useMemo(() => e.filter((e) => e instanceof d.R), [e]),
                n = l.useMemo(() => t.map((e) => e.applicationId), [t]),
                i = (0, c.A)(n),
                r = e.find((e) => !(e instanceof d.R));
            if (null != r) return { widget: r, name: W.Ok[r.type](r) };
            for (let [e, n] of t.entries()) {
                let t = i[e]?.name;
                if (null != t) return { widget: n, name: t };
            }
            return null;
        })(R),
        b = null != r,
        H = a && b && A,
        O = b && R.length > 0 && (H || null != _),
        v = H || O,
        y = l.useRef(!1);
    l.useEffect(() => {
        v && !y.current && ((y.current = !0), x({ action: "VIEW_NEW_CONTENT_NOTICE" }));
    }, [v, x]);
    let D = l.useCallback(() => {
            (x({ action: "PRESS_NEW_CONTENT_WISHLIST", section: I.RP.WISHLIST }), r?.({ tabSection: I.RP.WISHLIST }));
        }, [x, r]),
        L = (_?.widget ?? R[0])?.id,
        q = l.useCallback(() => {
            (x({ action: "PRESS_NEW_CONTENT_WIDGETS", section: I.RP.WIDGETS }),
                r?.({ tabSection: I.RP.WIDGETS, scrollTarget: null != L ? (0, I.LT)(L) : void 0 }));
        }, [x, r, L]);
    if (!b) return null;
    function G(e) {
        return (t, n) => (0, i.jsx)(o.Anchor, { onClick: e, className: j.KH, children: t }, n);
    }
    return (0, i.jsxs)(i.Fragment, {
        children: [
            P && (0, i.jsx)(f.EY, { location: k }),
            (function () {
                if (O && H)
                    return (0, i.jsx)(w, {
                        children: p.intl.format(p.t["6fAJWt"], { widgetsHook: G(q), wishlistHook: G(D) }),
                    });
                if (O && null != _)
                    return (0, i.jsx)(w, {
                        children:
                            1 === R.length
                                ? p.intl.format(p.t.q0ghly, { widgetName: _.name, widgetHook: G(q) })
                                : p.intl.format(p.t.LqOO0d, {
                                      widgetName: _.name,
                                      count: R.length - 1,
                                      widgetHook: G(q),
                                  }),
                    });
                if (H) {
                    let e = p.intl.formatToPlainString(p.t.wKJfIg, { count: C });
                    return (0, i.jsx)(s.D, {
                        onClick: D,
                        "aria-label": e,
                        className: j.S4,
                        children: (0, i.jsx)(w, { children: e }),
                    });
                }
                return null;
            })(),
        ],
    });
}
