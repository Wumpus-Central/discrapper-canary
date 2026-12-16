var i = n(318346),
    r = n(505274),
    a = n(129230),
    s = n(422533),
    l = n(164562),
    o = n(652215);
function d(e) {
    let t = s.A.serverSnapshot,
        n = (0, l.ol)();
    return {
        location: e,
        balance_before: r.A.balance,
        total_burned: t?.totalBurned,
        badge_tier: null != t && n.length > 0 ? (0, l.VL)(n, t.totalBurned) + 1 : void 0,
    };
}
n.d(
    t,
    {},
    {
        D2: function () {
            return d(s.A.analyticsEntrypoint);
        },
        Qe: function (e) {
            let t = d(s.A.analyticsEntrypoint);
            switch (e) {
                case "opened":
                    a.default.track(o.HAw.ORB_VOID_OPENED, t);
                    break;
                case "consent_viewed":
                    a.default.track(o.HAw.ORB_VOID_CONSENT_VIEWED, t);
                    break;
                case "consent_accepted":
                    a.default.track(o.HAw.ORB_VOID_CONSENT_ACCEPTED, t);
                    break;
                case "out_of_orbs_viewed":
                    a.default.track(o.HAw.ORB_VOID_OUT_OF_ORBS_VIEWED, t);
            }
        },
        pR: function (e) {
            (0, i.Y)(e);
        },
        uj: function () {
            a.default.track(o.HAw.ORB_VOID_SOUND_HEARD, d("orb_shop"));
        },
    },
);
