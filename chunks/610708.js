var s = r(626584),
    n = r(243586);
let a = new s.A("CapDispatch");
function l(e, t) {
    try {
        a.error(e, t);
    } catch {}
}
function i(e, t, r) {
    return function () {
        for (var s = arguments.length, n = Array(s), a = 0; a < s; a++) n[a] = arguments[a];
        try {
            return t(...n);
        } catch (t) {
            l(`Unable to update ${e}`, t);
            try {
                r?.();
            } catch (t) {
                l(`Unable to reset ${e}`, t);
            }
            return !1;
        }
    };
}
r.d(
    t,
    {},
    {
        Lb: function (e, t) {
            return Object.fromEntries(
                Object.entries(t).map((t) => {
                    let [r, s] = t;
                    return [r, null == s ? s : i(e, s)];
                }),
            );
        },
        N_: i,
        f3: l,
        km: function (e, t, r, s) {
            try {
                (0, n.vt)(e, t, s) && l(t, r);
            } catch {
                l(t, r);
            }
        },
    },
);
