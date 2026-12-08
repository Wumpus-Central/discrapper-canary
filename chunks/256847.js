n.d(t, { A: () => c });
var r = n(477900),
    a = n(477782),
    u = n(342053),
    i = n(23722),
    s = n(192308),
    l = n(294454),
    o = n(792996);
function c(e) {
    let { user: t, location: c } = e,
        d = (0, u.g)(c),
        f = (0, i.A)(() => {
            !(function (e) {
                let { user: t, source: a } = e;
                (0, s.mM)(
                    async () => {
                        let { default: e } = await Promise.all([
                            n.e(796662),
                            n.e(25343),
                            n.e(592e3),
                            n.e(524434),
                            n.e(99965),
                            n.e(706073),
                            n.e(227512),
                            n.e(933947),
                            n.e(769281),
                            n.e(392833),
                            n.e(927719),
                            n.e(361079),
                            n.e(481647),
                            n.e(749248),
                            n.e(900361),
                            n.e(844780),
                            n.e(45072),
                            n.e(577084),
                            n.e(708692),
                            n.e(957506),
                            n.e(329004),
                            n.e(97210),
                            n.e(387933),
                            n.e(260218),
                            n.e(362422),
                            n.e(789573),
                            n.e(732272),
                            n.e(935948),
                            n.e(401518),
                            n.e(236946),
                            n.e(593020),
                            n.e(692639),
                            n.e(334119),
                            n.e(890480),
                            n.e(440963),
                            n.e(766031),
                            n.e(394317),
                            n.e(428967),
                            n.e(12762),
                            n.e(304329),
                            n.e(472041),
                        ]).then(n.bind(n, 627664));
                        return (n) => (0, r.jsx)(e, { ...n, user: t, source: a });
                    },
                    { stackingBehavior: "stack", modalKey: l.aU },
                );
            })({ user: t, source: "user-profile-embed" });
        });
    return d ? (0, r.jsx)(a.Dr, { id: "share-profile", label: o.intl.string(o.t["sFN1/M"]), action: f }) : null;
}
