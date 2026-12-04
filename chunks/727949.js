var i = n(855986),
    r = n(554146),
    l = n(826673),
    u = n(543862),
    s = n(617617),
    a = n(927813),
    o = n(661191),
    d = n(851746),
    E = n(103411),
    c = n(49999),
    _ = n(792996);
n.d(
    e,
    {},
    {
        GQ: function (t) {
            let e = (t - Date.now()) / a.A.Millis.HOUR;
            return e > 24
                ? _.intl.formatToPlainString(_.t["g9s+dA"], { numDays: Math.floor(e / 24) })
                : e >= 1
                  ? _.intl.formatToPlainString(_.t.k9v33y, { numHours: Math.floor(e) })
                  : _.intl.formatToPlainString(_.t["/d0GmT"], { numMinutes: Math.floor(60 * e) });
        },
        NF: function (t) {
            let { trialOffer: e } = t;
            if (null == e) return !1;
            let n = e.isReferralTrial,
                i = !e.isRedeemed,
                r = new Date(o.default.extractTimestamp(e.id)),
                l = new Date();
            return n && i && l >= r;
        },
        QG: function () {
            (0, l.Dr)(r.M.REFERRAL_PROGRAM_NITRO_TAB_BADGE);
        },
        Tp: function () {
            let t = (0, E.m)(!1),
                e = (0, i.bG)([d.A], () => d.A.getReferralsRemaining()),
                n = (0, i.bG)([d.A], () => d.A.getReminderStateId()),
                u = (0, i.bG)([s.A], () => null != n && (0, l.u$)(r.M.REFERRAL_PROGRAM_POPOVER_V2, n).isDismissed);
            return null != n && t && !u && null != e && e > 0;
        },
        ZR: function () {
            return (0, l.k8)(r.M.REFERRAL_PROGRAM_NITRO_TAB_BADGE);
        },
        ne: function (t) {
            null != t && (0, u.qr)(r.M.REFERRAL_PROGRAM_POPOVER_V2, t, { dismissAction: c.i.INDIRECT_ACTION });
        },
    },
);
