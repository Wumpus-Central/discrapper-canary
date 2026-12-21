var l = n(582128),
    r = n(136857),
    i = n(682689),
    o = n(975571),
    a = n(652215),
    s = n(146587),
    u = n(549652);
function c() {
    return (0, i.t4)((e) => e.purchaseType === a.VVm.SUBSCRIPTION && (!e.isGift || e.getIsRecurringGiftCheckout()));
}
function d() {
    return (0, i.t4)(
        (e) => null == e.order && (e.isGift || e.activeSubscription?.isPausedAllowsResumeButNotUpdates !== !0),
    );
}
n.d(
    t,
    {},
    {
        C0: d,
        E0: c,
        M7: function (e) {
            let t = c(),
                n = d();
            return l.useMemo(() => {
                if (!n) return null;
                let l = o.A.getArticleURL("14155060633623");
                switch (e) {
                    case r.tG.BILLING_PURCHASE_BLOCKED_LINK_FAMILY_CENTER:
                        return s.intl.format(t ? u.default["h1+1S2"] : u.default.yvtGTP, { helpCenterLink: l });
                    case r.tG.BILLING_PURCHASE_BLOCKED_PARENT_CONSENT_REQUIRED:
                        if (!t) return s.intl.string(s.t["5mlOCW"]);
                        return s.intl.format(u.default.uBMxq6, { helpCenterLink: l });
                    case r.tG.BILLING_PURCHASE_BLOCKED_PARENT_CONSENT_REQUIRED_REGULATED:
                        if (!t) return s.intl.string(s.t["5mlOCW"]);
                        return s.intl.format(u.default.s3QVpU, { helpCenterLink: l });
                    case r.tG.BILLING_PURCHASE_BLOCKED_VERIFY_AGE:
                        return s.intl.format(t ? u.default.cvSgzR : u.default["0qnDbd"], { helpCenterLink: l });
                    case r.tG.BILLING_PURCHASE_BLOCKED_FAMILY_CENTER_UNAVAILABLE:
                        return s.intl.string(s.t["5mlOCW"]);
                    default:
                        return null;
                }
            }, [e, t, n]);
        },
    },
);
