let i, r, a, s, l, o, d, u;
n.d(t, { A: () => v });
var c = n(439372),
    _ = n(626584),
    E = n(520524),
    f = n(976860),
    A = n(287809),
    h = n(485389),
    I = n(243586),
    p = n(337026),
    m = n(690814),
    g = n(477900);
n(582128);
var T = n(989518),
    S = n(370340),
    N = n(906137),
    C = n(652215);
let O = {
    sidebar: {
        header: {
            Icon: function (e) {
                let { className: t } = e;
                return (0, g.jsx)(T.A, {
                    size: "custom",
                    width: 20,
                    height: 20,
                    color: "currentColor",
                    className: t,
                    "aria-hidden": !0,
                });
            },
            ActionButton: N.Uq,
            PopoutMenu: null,
            openContextMenu: null,
        },
        channelList: { Component: N.GR, openContextMenu: null },
    },
    content: {
        EmptyState: function (e) {
            let { channelId: t, renderDefault: n } = e;
            return null == t ? (0, g.jsx)(N.$Z, {}) : n();
        },
        Header: function (e) {
            let { channel: t, onContextMenu: n, renderDefault: i } = e;
            return (0, S.A)(t) ? (0, g.jsx)(N.C3, { channel: t, onContextMenu: n }) : i();
        },
        SidePanel: function (e) {
            let { channel: t, section: n, renderDefault: i } = e;
            return (0, S.A)(t) && n === C.YvQ.MEMBERS ? (0, g.jsx)(N.$7, { channel: t, children: i() }) : i();
        },
    },
};
n(886707);
let R = new _.A("CapManager"),
    y = 0,
    L = "idle";
function b() {
    let e = (0, h.L)() ? A.default.getCurrentUser()?.id : void 0;
    e !== a &&
        (y++,
        u?.(),
        null != a &&
            ((0, I.mo)("model"),
            (0, I.mo)("storage"),
            (0, I.mo)("sync"),
            (0, I.fu)(),
            s?.(),
            (s = void 0),
            (l = void 0),
            (L = "idle"),
            (0, f.dk)(void 0),
            (0, p.PQ)()),
        (a = e),
        null != e &&
            (async function (e, t) {
                ((o = performance.now()), (L = "loading model and navigation"), (d = void 0));
                let c = setTimeout(() => {
                    t === y && a === e && (0, I.vt)("model", `Cap is still ${L}. Reload if loading does not finish.`);
                }, 15e3);
                function _() {
                    clearTimeout(c);
                }
                u = _;
                try {
                    if (
                        (await Promise.all([
                            (0, p.V2)(),
                            (async function () {
                                try {
                                    ((r ??= (async () => {
                                        let { loadCapNavigationResolver: e } = await n
                                            .e(781795)
                                            .then(n.bind(n, 326144));
                                        return e();
                                    })()),
                                        (i = await r));
                                } catch (e) {
                                    throw ((r = void 0), e);
                                }
                            })(),
                        ]),
                        t !== y || a !== e || !(0, h.L)())
                    )
                        return;
                    ((0, f.dk)((e, t) =>
                        (function (e, t, n) {
                            let r = /^\/channels\/\d+\/(\d+)(?:\/\d+)?\/?$/.exec(e.pathname ?? "");
                            if (
                                __OVERLAY__ ||
                                !0 === e.isAppStartupNavigation ||
                                null == r ||
                                e.state?.capServerChannelId === r[1] ||
                                !n() ||
                                null == i
                            )
                                return e;
                            let a = i(e, t);
                            return a === e ? e : { ...e, ...a };
                        })(e, t, h.L),
                    ),
                        (L = "loading runtime"));
                    let { initializeCapRuntime: u, getCapRuntimeDiagnostics: c } = await Promise.all([
                        n.e(494822),
                        n.e(978353),
                        n.e(830873),
                        n.e(42972),
                        n.e(263587),
                        n.e(434018),
                        n.e(889447),
                        n.e(100284),
                        n.e(871364),
                        n.e(521001),
                        n.e(557783),
                        n.e(132826),
                        n.e(560250),
                        n.e(862826),
                        n.e(747004),
                    ]).then(n.bind(n, 5639));
                    t === y &&
                        a === e &&
                        (0, h.L)() &&
                        ((s = u()),
                        (l = c),
                        (L = "ready"),
                        (d = performance.now()),
                        (0, I.mo)("model"),
                        R.verbose("Cap runtime ready", { elapsedMs: performance.now() - o }));
                } catch (n) {
                    if (t !== y || a !== e) return;
                    ((L = "failed"),
                        (d = performance.now()),
                        (0, I.vt)(
                            "model",
                            `Cap could not load its model: ${n instanceof Error ? n.message : "Feature unavailable"}. Reload to retry.`,
                        ) && R.error("Unable to prepare the Cap view", n));
                } finally {
                    (_(), u === _ && (u = void 0));
                }
            })(e, y));
}
class D extends c.A {
    unregisterUI;
    stores = new Map([[A.default, b]]);
    _initialize() {
        (Object.defineProperty(window, "__capLoadDiagnostics", {
            configurable: !0,
            get: () => {
                if ((0, h.L)())
                    return () => ({
                        access: (0, h.L)(),
                        stage: L,
                        elapsedMs: null == o ? null : Math.round((d ?? performance.now()) - o),
                        modelReady: null != m.A.getModel(),
                        sidebarRegistered: null != this.unregisterUI,
                        runtime: l?.(),
                        failures: (0, I._9)(),
                        lastPersistenceErrors: (0, I.On)(),
                    });
            },
        }),
            (this.unregisterUI = (0, E.rA)("@cap", O)));
    }
    _terminate() {
        (delete window.__capLoadDiagnostics,
            u?.(),
            (u = void 0),
            (L = "idle"),
            (l = void 0),
            (0, I.mo)("model"),
            (0, I.mo)("storage"),
            (0, I.mo)("sync"),
            (0, I.fu)(),
            this.unregisterUI?.(),
            (this.unregisterUI = void 0),
            (0, f.dk)(void 0),
            y++,
            (a = void 0),
            s?.(),
            (s = void 0),
            (0, p.PQ)());
    }
}
let v = new D();
