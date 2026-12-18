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
    return (function (e) {
        let t = (0, l.k)(o.k4),
            n = (0, l.k)(o.pX),
            u = (0, i.bG)([r.A], () => r.A.getAnyOfUserTrialOfferId([o.Hp, o.fY, o.bi, o.MX])),
            c = (0, l.k)(u),
            _ = (0, l.k)(o.J7),
            E = (0, l.k)(o.Tt),
            f = (0, l.k)(o.Dw),
            A = (0, l.k)(o.yo),
            h = (0, i.bG)([r.A], () => r.A.getGenericUserTrialOfferId()),
            I = (0, l.k)(h),
            p = (0, i.bG)([a.A], () => (void 0 === e ? null : (a.A.getRelevantUserTrialOffer(e) ?? null))),
            m =
                d(f, void 0) ??
                d(p, void 0) ??
                d(A, void 0) ??
                d(t, void 0) ??
                d(n, void 0) ??
                d(c, void 0) ??
                d(_, void 0) ??
                d(E, void 0),
            g = f ?? p ?? A ?? I ?? E,
            { enabled: T } = s.A.useConfig({ location: "usePremiumTrialOfferCandidates" });
        return T ? g : m;
    })(e);
}
