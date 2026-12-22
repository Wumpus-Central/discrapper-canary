var a = n(266665),
    i = n(125919);
let c = new (n(626584).A)("PhoenixInstalledState"),
    s = !1,
    r = 0;
n.d(
    e,
    {},
    {
        K: async function () {
            let t = (0, i.KJ)();
            try {
                s = (await (0, i.Xs)()) === !0;
            } catch (t) {
                (c.warn("Phoenix install check failed", t), (s = !1));
            }
            return ((r = t), s);
        },
        l: function () {
            return (!(0, a.ki)() || (!!(0, i.Oz)() && r === (0, i.KJ)())) && s;
        },
    },
);
