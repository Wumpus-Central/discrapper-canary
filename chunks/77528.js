n.d(t, { V: () => u });
var i = n(164636),
    r = n(875112),
    a = n(851746),
    s = n(742299),
    l = n(790826),
    o = n(682901);
function d(e, t) {
    return null == t || null == e || t.has(e.trialId) ? e : null;
}
function u(e) {
    return (function (e, t) {
        let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : s.A,
            u = (0, l.k)(o.k4),
            c = (0, l.k)(o.pX),
            _ = (0, i.bG)([r.A], () => r.A.getAnyOfUserTrialOfferId([o.Hp, o.fY, o.bi, o.MX])),
            E = (0, l.k)(_),
            f = (0, l.k)(o.J7),
            A = (0, l.k)(o.Tt),
            h = (0, l.k)(o.Dw),
            I = (0, l.k)(o.yo),
            p = (0, i.bG)([r.A], () => r.A.getGenericUserTrialOfferId()),
            m = (0, l.k)(p),
            g = (0, i.bG)([a.A], () => (void 0 === e ? null : (a.A.getRelevantUserTrialOffer(e) ?? null))),
            T = d(h, t) ?? d(g, t) ?? d(I, t) ?? d(u, t) ?? d(c, t) ?? d(E, t) ?? d(f, t) ?? d(A, t),
            S = h ?? g ?? I ?? m ?? A,
            { enabled: N } = n.useConfig({ location: "usePremiumTrialOfferCandidates" });
        return N ? S : T;
    })(e);
}
