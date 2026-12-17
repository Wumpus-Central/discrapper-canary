var n = _(266665),
    E = _(125919);
let O = new (_(626584).A)("PhoenixInstalledState"),
    c = !1,
    a = 0;
_.d(
    e,
    {},
    {
        K: async function () {
            let t = (0, E.KJ)();
            try {
                c = (await (0, E.Xs)()) === !0;
            } catch (t) {
                (O.warn("Phoenix install check failed", t), (c = !1));
            }
            return ((a = t), c);
        },
        l: function () {
            return (!(0, n.ki)() || (!!(0, E.Oz)() && a === (0, E.KJ)())) && c;
        },
    },
);
