n.d(t, { A: () => A });
var i = n(477900),
    l = n(582128),
    r = n(329921),
    a = n(834730),
    o = n(28863),
    s = n(939249),
    c = n(429913),
    u = n(183555),
    d = n(633075),
    f = n(695904),
    m = n(280272),
    h = n(573238),
    S = n(342442),
    g = n(855986),
    N = n(287809),
    E = n(419731),
    T = n(851767);
let k = [];
var I = n(946356),
    W = n(518477),
    j = n(229231),
    p = n(146587),
    x = n(482007);
function w(e) {
    let { children: t } = e;
    return (0, i.jsxs)(I.A.Overlay, {
        className: x.Uq,
        children: [
            (0, i.jsx)(r.N, { className: x.Pf }),
            (0, i.jsx)(a.E, { variant: "body-xs/medium", className: x.$h, children: t }),
        ],
    });
}
function A(e) {
    let t,
        { user: n, onOpenProfile: r, includeWishlist: a = !0, exposureLocation: I = "UserProfilePopout" } = e,
        { trackUserProfileAction: A } = (0, u.NJ)(),
        {
            hasNewWishlistItems: C,
            newWishlistItemCount: P,
            shouldLogExposure: R,
            shouldLogWidgetExposure: _,
        } = (0, h.A)(n),
        b =
            ((t = (0, m.jq)()?.enabled === !0),
            (0, g.yK)(
                [T.A, N.default],
                () =>
                    t && n.id !== N.default.getCurrentUser()?.id
                        ? (0, E.QR)(T.A.getWidgets(n.id), T.A.getProfileReadStateSectionAckedAt(n.id, S.o.WIDGETS))
                        : k,
                [n, t],
            )),
        H = (function (e) {
            let t = l.useMemo(() => e.filter((e) => e instanceof d.R), [e]),
                n = l.useMemo(() => t.map((e) => e.applicationId), [t]),
                i = (0, c.A)(n),
                r = e.find((e) => !(e instanceof d.R));
            if (null != r) return { widget: r, name: j.Ok[r.type](r) };
            for (let [e, n] of t.entries()) {
                let t = i[e]?.name;
                if (null != t) return { widget: n, name: t };
            }
            return null;
        })(b),
        O = null != r,
        v = a && O && C,
        y = O && b.length > 0 && (v || null != H),
        D = v || y,
        L = l.useRef(!1);
    l.useEffect(() => {
        D && !L.current && ((L.current = !0), A({ action: "VIEW_NEW_CONTENT_NOTICE" }));
    }, [D, A]);
    let q = l.useCallback(() => {
            (A({ action: "PRESS_NEW_CONTENT_WISHLIST", section: W.RP.WISHLIST }), r?.({ tabSection: W.RP.WISHLIST }));
        }, [A, r]),
        G = (H?.widget ?? b[0])?.id,
        J = l.useCallback(() => {
            (A({ action: "PRESS_NEW_CONTENT_WIDGETS", section: W.RP.WIDGETS }),
                r?.({ tabSection: W.RP.WIDGETS, scrollTarget: null != G ? (0, W.LT)(G) : void 0 }));
        }, [A, r, G]);
    if (!O) return null;
    function K(e) {
        return (t, n) => (0, i.jsx)(o.Anchor, { onClick: e, className: x.KH, children: t }, n);
    }
    return (0, i.jsxs)(i.Fragment, {
        children: [
            a && R && (0, i.jsx)(f.kM, { location: I }),
            _ && (0, i.jsx)(m.EY, { location: I }),
            (function () {
                if (y && v)
                    return (0, i.jsx)(w, {
                        children: p.intl.format(p.t["6fAJWt"], { widgetsHook: K(J), wishlistHook: K(q) }),
                    });
                if (y && null != H)
                    return (0, i.jsx)(w, {
                        children:
                            1 === b.length
                                ? p.intl.format(p.t.q0ghly, { widgetName: H.name, widgetHook: K(J) })
                                : p.intl.format(p.t.LqOO0d, {
                                      widgetName: H.name,
                                      count: b.length - 1,
                                      widgetHook: K(J),
                                  }),
                    });
                if (v) {
                    let e = p.intl.formatToPlainString(p.t.wKJfIg, { count: P });
                    return (0, i.jsx)(s.D, {
                        onClick: q,
                        "aria-label": e,
                        className: x.S4,
                        children: (0, i.jsx)(w, { children: e }),
                    });
                }
                return null;
            })(),
        ],
    });
}
