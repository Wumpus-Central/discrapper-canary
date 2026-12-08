var i = n(423034),
    r = n(769991),
    a = n(626584),
    s = n(652215);
let l = new a.A("ComponentDispatchUtils"),
    o = new r.H({
        maxListeners: 100,
        enableDevtools: !1,
        logger: {
            warn: function (e) {
                for (var t = arguments.length, n = Array(t > 1 ? t - 1 : 0), i = 1; i < t; i++) n[i - 1] = arguments[i];
                return l.warn(e, ...n);
            },
        },
        devtoolsReporter: function (e, t, n) {
            let r = Object.values(s.zOV).find((t) => e.startsWith(t)) ?? e;
            i.HF({
                type: "ComponentDispatch",
                description: r,
                data: { actionData: t, fullActionName: e },
                durationMs: n,
            });
        },
    });
n.d(t, { H: () => r.H }, { _: o });
