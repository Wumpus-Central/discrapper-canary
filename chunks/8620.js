var n = _(626584),
    E = _(253400);
let O = new n.A("PhoenixInstalledState"),
    c = !1;
_.d(
    e,
    {},
    {
        K: async function () {
            try {
                c = (await E.Ay.isPhoenixInstalled()) === !0;
            } catch (t) {
                (O.warn("Phoenix install check failed", t), (c = !1));
            }
            return c;
        },
        l: function () {
            return c;
        },
    },
);
