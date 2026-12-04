var i = n(474090),
    r = n(463057),
    a = n(682901);
n(618320);
var s = n(652215),
    l = n(818348);
function o(e) {
    let t = (0, r.EL)(e);
    return (
        e.type === l.rz.PREMIUM &&
        null != t &&
        a.hd[t.planId]?.premiumType === a.PremiumTypes.TIER_2 &&
        null == e.paymentSourceId &&
        null == e.paymentGateway &&
        null == e.paymentGatewaySubscriptionId &&
        null == e.trialId &&
        null == e.renewalMutations &&
        (e.status === s.Dmq.ACTIVE || e.status === s.Dmq.CANCELED)
    );
}
n.d(
    t,
    {},
    {
        cc: function (e) {
            return e.currentPeriodEnd.getTime() - Date.now();
        },
        vY: o,
        zY: function (e, t) {
            return !e.hasFreePremium() && (0, i.YE)(e, a.PremiumTypes.TIER_2) && o(t);
        },
    },
);
