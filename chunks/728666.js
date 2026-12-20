n.d(t, { o1: () => p, bV: () => f, FY: () => h, PA: () => E });
var r = n(855986),
    i = n(780964),
    l = n(766075),
    a = n(287809),
    s = n(166403),
    o = n(427262),
    c = n(593032),
    u = n(682901),
    m = n(88001),
    d = n(316898),
    g = n(146587),
    I = n(97352),
    x = n(927578),
    T = n(580630);
function f(e, t) {
    let { withIntervals: n } = t ?? {};
    if (null == e || !e.hasAnyPremiumGroup) return null;
    let r = e.planIdFromItems;
    if (null == r) return null;
    let i = I.A.get(r);
    if (null == i) return null;
    let l = (0, x.y8)(r),
        a = (0, T.$g)(l.amount, l.currency);
    if (!n) return a;
    {
        let { interval: e, intervalCount: t } = i;
        return (0, T.CE)(a, e, t);
    }
}
function p(e) {
    let t,
        n,
        { sender: r, channel: s, isSender: c, inviteState: u } = e,
        I = (0, m.DP)();
    if (c) {
        let e = (function (e, t) {
            if (null == t) return null;
            let n = t.recipients?.find((t) => t !== e.id),
                r = a.default.getUser(n);
            return null == r ? null : (0, o.$3)(r);
        })(r, s);
        if (null == e) return null;
        let c = g.intl.format(d.default.MkcFjx, { receiverName: e, premiumGroupProductName: I });
        switch (u) {
            case m.xI.ACCEPTED:
                ((t = g.intl.formatToPlainString(d.default.K37xCB, { premiumGroupProductName: I })),
                    (n = g.intl.formatToPlainString(d.default["W7e/z1"], { receiverName: e })));
                break;
            case m.xI.REMOVED:
            case m.xI.NOT_FOUND:
            case m.xI.ERROR:
                ((t = g.intl.formatToPlainString(d.default.YLvraS, { premiumGroupProductName: I })),
                    (n = g.intl.format(d.default.BHxlIR, {
                        premiumGroupProductName: I,
                        onClick: () => {
                            (0, l.openUserSettings)(i.WebUserSettings.SUBSCRIPTIONS_PANEL);
                        },
                    })));
                break;
            case m.xI.PENDING:
            default:
                ((t = g.intl.formatToPlainString(d.default["5uwv8J"], { premiumGroupProductName: I })),
                    (n = g.intl.formatToPlainString(d.default["AmE0B/"], { receiverName: e })));
        }
        return { message: c, header: t, body: n };
    }
    {
        let e = (0, o.$3)(r),
            i = g.intl.format(d.default["51Kv/4"], { senderName: e, premiumGroupProductName: I, helpCenterLink: m.TE });
        switch (u) {
            case m.xI.ACCEPTED:
                ((t = g.intl.string(d.default.ssge1y)),
                    (n = g.intl.formatToPlainString(d.default.fTAcw3, { senderName: e })));
                break;
            case m.xI.REMOVED:
            case m.xI.NOT_FOUND:
            case m.xI.ERROR:
                ((t = g.intl.formatToPlainString(d.default["AmLUw+"], { premiumGroupProductName: I })),
                    (n = g.intl.formatToPlainString(d.default["7XAuyg"], { premiumGroupProductName: I })));
                break;
            case m.xI.PENDING:
            default:
                ((t = g.intl.string(d.default.ssge1y)),
                    (n = g.intl.formatToPlainString(d.default.MkcdX8, { senderName: e, premiumGroupProductName: I })));
        }
        return { message: i, header: t, body: n };
    }
}
function h(e) {
    let { isGift: t } = e;
    return E() && !t;
}
function E() {
    let e = (0, c.A)({ location: "PremiumGroupPurchase" }),
        t = (0, r.bG)([s.A], () => s.A.getPremiumSubscription()),
        n = (0, r.bG)([a.default], () => a.default.getCurrentUser());
    return (
        !n?.isPremiumWithFractionalPremiumOnly() &&
        !!e &&
        (null == t || (u.BL.has(t.premiumPlanIdFromItems ?? "") && !t.isPurchasedExternally))
    );
}
