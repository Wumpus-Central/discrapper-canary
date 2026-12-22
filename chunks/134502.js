var l = n(582128),
    i = n(136857),
    r = n(682689),
    a = n(975571),
    s = n(740286),
    o = n(652215),
    u = n(146587),
    c = n(330446);
function d() {
    return (0, r.t4)((e) => e.purchaseType === o.VVm.SUBSCRIPTION && (!e.isGift || e.getIsRecurringGiftCheckout()));
}
function m() {
    return (0, r.t4)(
        (e) => null == e.order && (e.isGift || e.activeSubscription?.isPausedAllowsResumeButNotUpdates !== !0),
    );
}
function p(e, t) {
    let n = a.A.getArticleURL("14155060633623");
    switch (e) {
        case i.tG.BILLING_PURCHASE_BLOCKED_LINK_FAMILY_CENTER:
            return u.intl.format(t ? c.default["h1+1S2"] : c.default.yvtGTP, { helpCenterLink: n });
        case i.tG.BILLING_PURCHASE_BLOCKED_PARENT_CONSENT_REQUIRED:
            if (!t) return u.intl.string(u.t["5mlOCW"]);
            return u.intl.format(c.default.uBMxq6, { helpCenterLink: n });
        case i.tG.BILLING_PURCHASE_BLOCKED_PARENT_CONSENT_REQUIRED_REGULATED:
            if (!t) return u.intl.string(u.t["5mlOCW"]);
            return u.intl.format(c.default.s3QVpU, { helpCenterLink: n });
        case i.tG.BILLING_PURCHASE_BLOCKED_VERIFY_AGE:
            return u.intl.format(t ? c.default.cvSgzR : c.default["0qnDbd"], { helpCenterLink: n });
        case i.tG.BILLING_PURCHASE_BLOCKED_FAMILY_CENTER_UNAVAILABLE:
            return u.intl.string(u.t["5mlOCW"]);
        default:
            return null;
    }
}
function h() {
    return (0, r.t4)((e) => (null != e.orderRecord ? (0, s.PW)(e.orderRecord.orderLineItems) : null));
}
n.d(
    t,
    {},
    {
        C0: m,
        E0: d,
        M7: function (e) {
            let t = d(),
                n = m();
            return l.useMemo(() => (n ? p(e, t) : null), [e, t, n]);
        },
        UJ: function (e) {
            let t = h();
            return l.useMemo(() => (null != t ? p(e, t) : null), [e, t]);
        },
        h9: h,
    },
);
