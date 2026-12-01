n.d(e, { o1: () => E, bV: () => h, FY: () => x, O9: () => A, PA: () => p });
var l = n(855986),
    r = n(780964),
    i = n(766075),
    a = n(287809),
    u = n(166403),
    s = n(427262),
    o = n(593032),
    f = n(682901),
    c = n(88001),
    d = n(707328),
    m = n(792996),
    P = n(97352),
    g = n(448645),
    I = n(580630);
function h(t, e) {
    let { withIntervals: n } = e ?? {};
    if (null == t || !t.hasAnyPremiumGroup) return null;
    let l = t.planIdFromItems;
    if (null == l) return null;
    let r = P.A.get(l);
    if (null == r) return null;
    let i = (0, g.y8)(l),
        a = (0, I.$g)(i.amount, i.currency);
    if (!n) return a;
    {
        let { interval: t, intervalCount: e } = r;
        return (0, I.CE)(a, t, e);
    }
}
function E(t) {
    let e,
        n,
        { sender: l, channel: u, isSender: o, inviteState: f } = t,
        P = (0, c.DP)();
    if (o) {
        let t = (function (t, e) {
            if (null == e) return null;
            let n = e.recipients?.find((e) => e !== t.id),
                l = a.default.getUser(n);
            return null == l ? null : (0, s.$3)(l);
        })(l, u);
        if (null == t) return null;
        let o = m.intl.format(d.default.MkcFjx, { receiverName: t, premiumGroupProductName: P });
        switch (f) {
            case c.xI.ACCEPTED:
                ((e = m.intl.formatToPlainString(d.default.K37xCB, { premiumGroupProductName: P })),
                    (n = m.intl.formatToPlainString(d.default["W7e/z1"], { receiverName: t })));
                break;
            case c.xI.REMOVED:
            case c.xI.NOT_FOUND:
            case c.xI.ERROR:
                ((e = m.intl.formatToPlainString(d.default.YLvraS, { premiumGroupProductName: P })),
                    (n = m.intl.format(d.default.BHxlIR, {
                        premiumGroupProductName: P,
                        onClick: () => {
                            (0, i.openUserSettings)(r.X.SUBSCRIPTIONS_PANEL);
                        },
                    })));
                break;
            case c.xI.PENDING:
            default:
                ((e = m.intl.formatToPlainString(d.default["5uwv8J"], { premiumGroupProductName: P })),
                    (n = m.intl.formatToPlainString(d.default["AmE0B/"], { receiverName: t })));
        }
        return { message: o, header: e, body: n };
    }
    {
        let t = (0, s.$3)(l),
            r = m.intl.format(d.default["51Kv/4"], { senderName: t, premiumGroupProductName: P, helpCenterLink: c.TE });
        switch (f) {
            case c.xI.ACCEPTED:
                ((e = m.intl.string(d.default.ssge1y)),
                    (n = m.intl.formatToPlainString(d.default.fTAcw3, { senderName: t })));
                break;
            case c.xI.REMOVED:
            case c.xI.NOT_FOUND:
            case c.xI.ERROR:
                ((e = m.intl.formatToPlainString(d.default["AmLUw+"], { premiumGroupProductName: P })),
                    (n = m.intl.formatToPlainString(d.default["7XAuyg"], { premiumGroupProductName: P })));
                break;
            case c.xI.PENDING:
            default:
                ((e = m.intl.string(d.default.ssge1y)),
                    (n = m.intl.formatToPlainString(d.default.MkcdX8, { senderName: t, premiumGroupProductName: P })));
        }
        return { message: r, header: e, body: n };
    }
}
function x(t) {
    let { isGift: e } = t;
    return p() && !e;
}
function p() {
    let t = (0, o.A)({ location: "PremiumGroupPurchase" }),
        e = (0, l.bG)([u.A], () => u.A.getPremiumSubscription()),
        n = (0, l.bG)([a.default], () => a.default.getCurrentUser());
    return (
        !n?.isPremiumWithFractionalPremiumOnly() &&
        !!t &&
        (null == e || (f.BL.has(e.premiumPlanIdFromItems ?? "") && !e.isPurchasedExternally))
    );
}
function A() {
    let t = (0, o.A)({ location: "PremiumGroupPurchase" }),
        e = p(),
        n = (0, l.bG)([a.default], () => a.default.getCurrentUser());
    return !!t && !!e && (null == n || !n.isPremiumWithPremiumGroup());
}
