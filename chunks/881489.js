var i = n(477900);
n(582128);
var l = n(447732),
    s = n(855986),
    r = n(554146);
if (221552 == n.j) var o = n(192308);
var a = n(496431),
    c = n(366999),
    u = n(826673),
    d = n(543862),
    m = n(287809),
    f = n(203528),
    h = n(469778),
    g = n(682901);
function E(e, t, l) {
    if ((0, o.ue)()) return;
    let { isDismissed: s } = (0, u.u$)(t, l);
    function r(e) {
        (0, d.qr)(t, l, { dismissAction: e, forceTrack: !0 });
    }
    s ||
        (0, o.mM)(
            async () => {
                if ("followup" === e) {
                    let { default: e } = await Promise.all([n.e(148942), n.e(594161), n.e(924580)]).then(
                        n.bind(n, 34255),
                    );
                    return (n) => (0, i.jsx)(e, { renderModalProps: n, dismissibleContent: t, markAsDismissed: r });
                }
                let { default: l } = await Promise.all([n.e(148942), n.e(334624), n.e(747948)]).then(n.bind(n, 166247));
                return (e) => (0, i.jsx)(l, { renderModalProps: e, dismissibleContent: t, markAsDismissed: r });
            },
            { modalKey: "ReverseTrialUpsellModal" },
        );
}
n.d(
    t,
    {},
    {
        QM: function () {
            if (null == m.default.getCurrentUser()) return;
            let e = f.A.getUserTrialOffer(g.Tt);
            null != e && E("followup", r.M.ML_REVERSE_TRIAL_FOLLOWUP_UPSELL_MODAL, e.id);
        },
        Zb: function (e) {
            let t = (0, a.A)(e.toDate(), 36e5);
            return Math.max(1, (0, c.Vb)(t).days);
        },
        al: function () {
            let e = m.default.getCurrentUser();
            if (null == e || !e.isOnReverseTrial()) return;
            let t = h.A.getFractionalPremium({ excludeReverseTrial: !1 }).find(
                (e) => e.sourceType === l.G.REVERSE_TRIAL,
            );
            null != t && E("initial", r.M.ML_REVERSE_TRIAL_UPSELL_MODAL, t.id);
        },
        ds: function () {
            return (0, s.bG)([m.default], () => {
                let e = m.default.getCurrentUser();
                return e?.isOnReverseTrial() ?? !1;
            });
        },
    },
);
