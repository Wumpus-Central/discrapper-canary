var r = n(582128),
    l = n(196765),
    i = n(775602),
    u = n(976860),
    a = n(751841),
    o = n(381991),
    s = n(313537),
    d = n(165963);
let c = { id: "move_walkthrough", dismissal: "forever" },
    p = (0, l.v)(() => ({ walkthrough: null })),
    f = null;
function h(e) {
    let t =
        "wand" === e.kind
            ? (f?.current ?? null)
            : document.querySelector(`[data-list-item-id="guildsnav___${e.guildId}"]`);
    if (null == t || !t.isConnected) return null;
    let n = t.getBoundingClientRect(),
        r = t.closest("nav")?.getBoundingClientRect();
    return n.height > 0 && n.top >= (r?.top ?? 0) && n.bottom <= (r?.bottom ?? window.innerHeight) ? t : null;
}
n.d(
    t,
    {},
    {
        Gl: function (e, t, n) {
            var r;
            if (null == t) return !1;
            let l = "server" === e.target.kind ? e.target.guildId : null;
            return (0, s.fL)(t) === l && (!e.blocking || ((r = e.projectId), (0, a.Xj)(n) === r));
        },
        H2: function (e) {
            r.useEffect(
                () => (
                    (f = e),
                    () => {
                        f = null;
                    }
                ),
                [e],
            );
        },
        US: h,
        bP: function () {
            return p((e) => e.walkthrough);
        },
        n0: function (e, t, n) {
            var r;
            if ((0, d.VS)(c, "") || null == h(n)) return;
            let l = ((r = (0, u.JK)().location.pathname), (0, a.Xj)(r) === e);
            p.setState({
                walkthrough: { projectId: e, appName: t, target: n, blocking: l, landed: !l || i.Ay.useReducedMotion },
            });
        },
        rK: function (e) {
            let { open: t, dontShowAgain: n = !1 } = e,
                { walkthrough: r } = p.getState();
            null != r && (n && (0, d.qv)(c, ""), p.setState({ walkthrough: null }), t && (0, o.A)(r.projectId));
        },
        vF: function () {
            let { walkthrough: e } = p.getState();
            null == e || e.landed || p.setState({ walkthrough: { ...e, landed: !0 } });
        },
    },
);
