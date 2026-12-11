var i = n(855986),
    r = n(209932),
    a = n(123741),
    s = n(980504);
function l(e) {
    let { placement: t } = a.fe.useConfig({ location: e }, { autoTrackExposure: !1 });
    return t !== a.XQ.OFF;
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let t = l(e),
                n = (0, i.bG)([r.A], () => r.A.getPremiumSounds());
            return t ? n : s.pD;
        },
        O: l,
    },
);
