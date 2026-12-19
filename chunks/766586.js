var i = n(909504),
    r = n(855986),
    l = n(155718),
    s = n(207560),
    a = n(287809);
function o(e) {
    return null != e && e !== l.Tk.VERIFIED_ADULT && e !== l.Tk.VERIFIED_TEEN;
}
n.d(
    t,
    {},
    {
        LH: function () {
            let e = (0, s.aX)(i.t.NOTICE),
                t = (0, r.bG)([a.default], () => o(a.default.getCurrentUser()?.ageVerificationStatus));
            return e && t;
        },
        S: function () {
            let e = (0, s.aX)(i.t.NOTICE),
                t = (0, r.bG)([a.default], () => {
                    var e;
                    return o((e = a.default.getCurrentUser()?.ageVerificationStatus)) && e !== l.Tk.INFERRED_ADULT;
                });
            return e && t;
        },
        Wt: function () {
            return (0, s.d6)(i.t.NOTICE) && o(a.default.getCurrentUser()?.ageVerificationStatus);
        },
    },
);
