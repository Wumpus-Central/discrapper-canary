n.d(t, { Tr: () => d, MJ: () => c, Gx: () => u, Ch: () => g, VF: () => o });
var i,
    s = n(661191),
    l = n(682901),
    r = (((i = {})[(i.PENDING = 1)] = "PENDING"), (i[(i.ACTIVE = 2)] = "ACTIVE"), (i[(i.ENDED = 3)] = "ENDED"), i),
    a = n(652215);
function o(e) {
    return e.type === a.rzx.GIFT && null != e.giftSubscription && e.status !== a.Dmq.ENDED;
}
function u(e) {
    return Array.from(e)
        .filter(o)
        .sort((e, t) => s.default.compare(t.id, e.id));
}
function c(e) {
    let { giftSubscription: t, status: n, canceledAt: i, currentPeriodEnd: s } = e,
        { recipientUserId: l } = t;
    return t.status === r.PENDING
        ? { kind: "pending", expiresAt: t.acceptanceExpiresAt, isCanceled: null != i }
        : n === a.Dmq.PAST_DUE || n === a.Dmq.BILLING_RETRY
          ? { kind: "payment_failed", recipientUserId: l }
          : null != i || t.status === r.ENDED
            ? { kind: "canceled", recipientUserId: l, canResubscribe: t.status === r.ACTIVE }
            : { kind: "active", renewsAt: s, recipientUserId: l };
}
function d(e) {
    switch (e) {
        case l.MM.PREMIUM_GIFT_MONTH_TIER_2:
            return { interval: l.WT.MONTH, intervalCount: 1 };
        case l.MM.PREMIUM_GIFT_YEAR_TIER_2:
            return { interval: l.WT.YEAR, intervalCount: 1 };
        default:
            return null;
    }
}
function g(e) {
    let t = new Set(),
        n = new Set();
    for (let { giftSubscription: i } of e)
        i.status === r.PENDING &&
            (null != i.initialGiftCode && t.add(i.initialGiftCode),
            null != i.initialEntitlementId && n.add(i.initialEntitlementId));
    return { giftCodes: t, entitlementIds: n };
}
