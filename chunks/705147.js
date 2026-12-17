var i = n(626584),
    s = n(917136),
    l = n(976910),
    r = n(46653);
let a = new i.A("MfaFactorUtils");
n.d(
    t,
    {},
    {
        k: async function (e) {
            try {
                await (0, s.JQ)();
            } catch (e) {
                a.warn(e);
            }
            let t = l.A.getCredentials().length;
            return "totp" === e ? 0 === t : 1 === t && !r.default.hasTOTPEnabled();
        },
    },
);
