var l = n(582128),
    r = n(192308),
    i = n(136857),
    o = n(478835),
    a = n(171576),
    s = n(899847),
    u = n(272053),
    c = n(780964),
    d = n(766075),
    C = n(134502),
    h = n(191627),
    m = n(146587),
    E = n(549652),
    p = n(462792);
async function f() {
    ((0, r.s7)(),
        s.Ay.selectTab(h.u9.ACTIVITY),
        await (0, d.openUserSettings)(c.WebUserSettings.FAMILY_CENTER_PANEL),
        u.A.navigate(c.WebUserSettings.FAMILY_CENTER_PANEL));
}
function _() {
    o.A.showAgeVerificationGetStartedModal({ entryPoint: a.q1.CHECKOUT_PURCHASE_BLOCKED });
}
n.d(
    t,
    {},
    {
        x: function (e) {
            let t = (0, C.E0)(),
                n = (0, C.C0)();
            return l.useMemo(() => {
                if (n)
                    switch (e) {
                        case i.tG.BILLING_PURCHASE_BLOCKED_LINK_FAMILY_CENTER:
                            return { text: m.intl.string(p.default["JK+LPq"]), onClick: f };
                        case i.tG.BILLING_PURCHASE_BLOCKED_PARENT_CONSENT_REQUIRED:
                        case i.tG.BILLING_PURCHASE_BLOCKED_PARENT_CONSENT_REQUIRED_REGULATED:
                            if (!t) return;
                            return { text: m.intl.string(E.default.RJVY0T), onClick: f };
                        case i.tG.BILLING_PURCHASE_BLOCKED_VERIFY_AGE:
                            return { text: m.intl.string(p.default.ieoXLc), onClick: _ };
                        default:
                            return;
                    }
            }, [e, t, n]);
        },
    },
);
