var i = n(793574),
    r = n(318346),
    a = n(505274),
    s = n(129230),
    l = n(422533),
    o = n(164562),
    d = n(652215);
n.d(
    t,
    {},
    {
        Q: function (e) {
            let t = l.A.serverSnapshot,
                n = (0, o.ol)(),
                i = {
                    location: l.A.analyticsEntrypoint,
                    balance_before: a.A.balance,
                    total_burned: t?.totalBurned,
                    badge_tier: null != t && n.length > 0 ? (0, o.VL)(n, t.totalBurned) + 1 : void 0,
                };
            switch (e) {
                case "opened":
                    s.default.track(d.HAw.ORB_VOID_OPENED, i);
                    break;
                case "consent_viewed":
                    s.default.track(d.HAw.ORB_VOID_CONSENT_VIEWED, i);
                    break;
                case "consent_accepted":
                    s.default.track(d.HAw.ORB_VOID_CONSENT_ACCEPTED, i);
                    break;
                case "out_of_orbs_viewed":
                    s.default.track(d.HAw.ORB_VOID_OUT_OF_ORBS_VIEWED, i);
            }
        },
        p: function (e) {
            ("account_popout" === e || "profile_badge" === e) &&
                (0, r.Y)({
                    pageType: "account_popout" === e ? i.A.USER_PROFILE_ACCOUNT_POPOUT : i.A.ORB_VOID_PROFILE_BADGE,
                    sectionType: i.A.ORB_VOID,
                    ctaObject: "account_popout" === e ? i.A.ORB_VOID_ACCOUNT_POPOUT : i.A.ORB_VOID_PROFILE_BADGE,
                });
        },
    },
);
