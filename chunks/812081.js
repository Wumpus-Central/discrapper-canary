var l = n(582128),
    i = n(196765),
    u = n(775602),
    r = n(71393);
let o = (0, i.v)(() => ({ flight: null })),
    d = new Map(),
    a = 1,
    g = null;
function h(t) {
    let e =
        "wand" === t.kind
            ? (g?.current ?? null)
            : document.querySelector(`[data-list-item-id="guildsnav___${t.guildId}"]`);
    if (null == e || !e.isConnected) return null;
    let n = e.getBoundingClientRect(),
        l = e.closest("nav")?.getBoundingClientRect();
    return n.height > 0 && n.top >= (l?.top ?? 0) && n.bottom <= (l?.bottom ?? window.innerHeight) ? e : null;
}
function c(t) {
    let e = d.get(t);
    return (null != e && d.delete(t), e);
}
n.d(
    e,
    {},
    {
        Dp: function (t) {
            let e = o.getState().flight;
            null != e && e.id === t && c(t)?.();
        },
        HW: function (t) {
            let e = o.getState().flight;
            if ((null != e && (o.setState({ flight: null }), c(e.id)?.()), null == h(t.target)))
                return void t.onLanded?.();
            let n = u.Ay.useReducedMotion,
                l = t.label?.trim(),
                i = null != l && "" !== l ? l : t.project.name,
                r = t.sourceRect ?? null,
                g = a++;
            if (n) {
                (t.onLanded?.(),
                    o.setState({
                        flight: {
                            id: g,
                            project: t.project,
                            label: i,
                            target: t.target,
                            sourceRect: r,
                            origin: t.origin ?? null,
                            reducedMotion: !0,
                        },
                    }));
                return;
            }
            (null != t.onLanded && d.set(g, t.onLanded),
                o.setState({
                    flight: {
                        id: g,
                        project: t.project,
                        label: i,
                        target: t.target,
                        sourceRect: r,
                        origin: t.origin ?? null,
                        reducedMotion: !1,
                    },
                }));
        },
        TW: function (t) {
            return null == t ? { kind: "wand" } : { kind: "server", guildId: t, name: r.A.getGuild(t)?.name ?? "" };
        },
        Vd: function (t) {
            if (null == t) return;
            let e = (t.closest('[role="dialog"], [role="alertdialog"]') ?? t).getBoundingClientRect();
            if (!(e.width <= 0) && !(e.height <= 0))
                return { left: e.left, top: e.top, width: e.width, height: e.height };
        },
        bU: function (t) {
            l.useEffect(
                () => (
                    (g = t),
                    () => {
                        g === t && (g = null);
                    }
                ),
                [t],
            );
        },
        iT: h,
        jY: function (t, e, n, l, i) {
            let u = e.x - t.x,
                r = Math.hypot(u, e.y - t.y),
                o = Math.min(130, Math.max(48, 0.28 * r));
            function d(t, e) {
                return Math.min(Math.max(t, i), Math.max(i, e - i));
            }
            let a = {
                x: d((t.x + e.x) / 2 + (u < 0 ? 0.08 * r : -(0.08 * r)), n.width),
                y: d(Math.min(t.y, e.y) - o, n.height),
            };
            return Array.from({ length: l + 1 }, (i, u) => {
                let r = u / l,
                    o = 1 - r;
                return {
                    x: d(o * o * t.x + 2 * o * r * a.x + r * r * e.x, n.width),
                    y: d(o * o * t.y + 2 * o * r * a.y + r * r * e.y, n.height),
                };
            });
        },
        lc: function () {
            return o((t) => t.flight);
        },
        zY: function (t) {
            let e = o.getState().flight;
            null != e && e.id === t && (o.setState({ flight: null }), c(t)?.());
        },
    },
);
