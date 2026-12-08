var i = n(474090),
    r = n(927578),
    a = n(682901),
    s = n(618320),
    l = n(652215),
    o = n(818348);
function d(e) {
    let t = (0, r.EL)(e);
    return (
        e.type === o.rz.PREMIUM &&
        null != t &&
        a.hd[t.planId]?.premiumType === a.PremiumTypes.TIER_2 &&
        null == e.paymentSourceId &&
        null == e.paymentGateway &&
        null == e.paymentGatewaySubscriptionId &&
        null == e.trialId &&
        null == e.renewalMutations &&
        (e.status === l.Dmq.ACTIVE || e.status === l.Dmq.CANCELED)
    );
}
function c(e) {
    return e.currentPeriodEnd.getTime() - Date.now();
}
n.d(
    t,
    {},
    {
        ZK: function (e) {
            let t = c(e);
            return t > 0 && t <= s.b;
        },
        cc: c,
        vY: d,
        zY: function (e, t) {
            return !e.hasFreePremium() && (0, i.YE)(e, a.PremiumTypes.TIER_2) && d(t);
        },
    },
);
