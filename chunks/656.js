n.d(e, { mX: () => h, DO: () => I });
var i = n(477900),
    r = n(582128),
    s = n(613412),
    a = n(404938),
    l = n(192308),
    o = n(478835),
    c = n(171576),
    u = n(612244),
    d = n(36149),
    E = n(112417),
    m = n(42376),
    g = n(652215),
    p = n(146587);
function f(t) {
    let e,
        n,
        { transitionState: l, onClose: m, onConfirm: g, ageGroup: f } = t,
        I = ((e = (0, d.yM)()), (n = (0, d.uE)()), e ? u.P2.TEEN : n ? u.P2.ADULT : u.P2.UNVERIFIED),
        {
            description: h,
            confirm: P,
            goBackIsPrimary: N,
        } = (function (t) {
            let e = (0, E.K)()[t],
                n = { text: p.intl.string(p.t.FDSSia), joins: !1 };
            switch (t) {
                case u.P2.ADULT:
                    return {
                        description: e,
                        confirm: { text: p.intl.string(p.t.wVq7uo), joins: !0 },
                        goBackIsPrimary: !1,
                    };
                case u.P2.TEEN:
                    return { description: e, confirm: n, goBackIsPrimary: !0 };
                case u.P2.UNVERIFIED:
                    return { description: e, confirm: n, goBackIsPrimary: !1 };
            }
        })(f ?? I),
        x = r.useCallback(async () => {
            if (P.joins) {
                (g?.(), await m());
                return;
            }
            o.A.showAgeVerificationGetStartedModal({ entryPoint: c.q1.NSFW_AGE_GATE });
        }, [P.joins, g, m]),
        j = { text: p.intl.string(p.t["/g10LC"]), onClick: m },
        A = { text: P.text, onClick: x },
        _ = N ? [{ ...A, variant: "secondary" }, j] : [{ ...j, variant: "secondary" }, A];
    return (0, i.jsx)(a.a, {
        transitionState: l,
        onClose: m,
        title: p.intl.string(p.t.xi46lg),
        subtitle: h,
        actions: _,
        trackingProps: {
            impression: { impressionName: s.ImpressionNames.USER_AGE_GATE_VERIFY },
            impressionType: s.ImpressionTypes.MODAL,
        },
    });
}
function I(t) {
    (0, l.qf)((e) => (0, i.jsx)(f, { ...e, ...t }));
}
function h(t) {
    let e = (function (t) {
        let e;
        switch (t) {
            case g.t02.UNDER_MINIMUM_AGE:
                e = u.P2.TEEN;
                break;
            case g.t02.AGE_GROUP_UNVERIFIED:
                e = u.P2.UNVERIFIED;
                break;
            default:
                return null;
        }
        return (0, m.e)("invite_accept_error") ? e : null;
    })(t);
    null != e && I({ ageGroup: e });
}
