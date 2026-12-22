var l = n(582128),
    i = n(192308),
    r = n(136857),
    a = n(478835),
    s = n(171576),
    o = n(899847),
    u = n(272053),
    c = n(780964),
    d = n(766075),
    m = n(134502),
    p = n(191627),
    h = n(146587),
    C = n(330446),
    f = n(378450);
async function E() {
    ((0, i.s7)(),
        o.Ay.selectTab(p.u9.ACTIVITY),
        await (0, d.openUserSettings)(c.WebUserSettings.FAMILY_CENTER_PANEL),
        u.A.navigate(c.WebUserSettings.FAMILY_CENTER_PANEL));
}
function g() {
    a.A.showAgeVerificationGetStartedModal({ entryPoint: s.q1.CHECKOUT_PURCHASE_BLOCKED });
}
function S(e, t) {
    switch (e) {
        case r.tG.BILLING_PURCHASE_BLOCKED_LINK_FAMILY_CENTER:
            return { text: h.intl.string(f.default["JK+LPq"]), onClick: E };
        case r.tG.BILLING_PURCHASE_BLOCKED_PARENT_CONSENT_REQUIRED:
        case r.tG.BILLING_PURCHASE_BLOCKED_PARENT_CONSENT_REQUIRED_REGULATED:
            if (!t) return;
            return { text: h.intl.string(C.default.RJVY0T), onClick: E };
        case r.tG.BILLING_PURCHASE_BLOCKED_VERIFY_AGE:
            return { text: h.intl.string(f.default.ieoXLc), onClick: g };
        default:
            return;
    }
}
n.d(
    t,
    {},
    {
        R: function (e) {
            let t = (0, m.h9)();
            return l.useMemo(() => (null != t ? S(e, t) : void 0), [e, t]);
        },
        x: function (e) {
            let t = (0, m.E0)(),
                n = (0, m.C0)();
            return l.useMemo(() => (n ? S(e, t) : void 0), [e, t, n]);
        },
    },
);
