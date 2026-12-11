n.d(t, { YG: () => A, bd: () => E, zp: () => C, jB: () => x, Oc: () => v, Zs: () => g, Td: () => h, bg: () => p });
var l = n(582128),
    i = n(196765),
    r = n(621466),
    a = n(723702);
let s = (0, n(945810).mj)({
    kind: "user",
    name: "2026-10-clips-drag-and-drop",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
var o = n(419490),
    u = n(825245),
    c = n(510163);
let d = "application/x-discord-clip",
    m = null,
    f = (0, i.v)(() => ({ phase: "idle" }));
function p() {
    return f((e) => "idle" !== e.phase);
}
function h() {
    return f((e) => "dragging" === e.phase);
}
function g(e) {
    let t = p(),
        n = l.useRef(!1);
    return (
        l.useLayoutEffect(() => {
            t ? (n.current = !0) : n.current && ((n.current = !1), e());
        }, [t, e]),
        h()
    );
}
function A() {
    let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
    m?.finish(e);
}
function C() {
    return null != m;
}
function x(e) {
    return (0, a.xl)() && e.types.includes(d) && s.getConfig({ location: "isClipDrag" }).enabled;
}
function E(e) {
    if (!x(e)) return;
    let t = e.getData(d);
    if (m?.clipId !== t) return;
    let n = o.Ay.getClipById(t);
    if (null != n && !0 !== n.pending && !(o.Ay.getExportingClipIds().size > 0)) return n;
}
function v(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        { enabled: n } = s.useConfig({ location: "useClipDrag" }),
        i = (0, a.xl)() && n,
        p = i && !t && !0 !== e.pending,
        h = l.useRef(null),
        g = l.useRef(null),
        C = l.useCallback(
            (t) => {
                let n = (0, r.vq)(t.target, Element)
                        ? t.target.closest('button, a, [role="button"], [data-clips-progress], [data-clips-avatars]')
                        : null,
                    l = h.current,
                    i = null != n && n !== l && l?.contains(n) === !0;
                if (!p || i || null == l || null == t.dataTransfer || o.Ay.getExportingClipIds().size > 0)
                    return void t.preventDefault();
                (A(),
                    t.dataTransfer.clearData(),
                    t.dataTransfer.setData(d, e.id),
                    (t.dataTransfer.effectAllowed = "copy"),
                    t.stopPropagation());
                let a = (0, u.v)(l, t),
                    s = l.ownerDocument,
                    c = (e) => {
                        null != e.dataTransfer && (e.dataTransfer.dropEffect = "none");
                    },
                    C = (e) => {
                        "Escape" === e.key && (e.preventDefault(), e.stopPropagation(), E());
                    },
                    x = () => E(),
                    E = function () {
                        let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                        (clearTimeout(v),
                            a(e),
                            s.removeEventListener("dragover", c, !0),
                            s.removeEventListener("dragend", x, !0),
                            s.removeEventListener("keydown", C, !0),
                            delete l.dataset.clipDragging,
                            (m = null),
                            f.setState({ phase: "idle" }),
                            (g.current = null));
                    };
                ((m = { clipId: e.id, finish: E }),
                    f.setState({ phase: "starting" }),
                    (g.current = E),
                    s.addEventListener("dragover", c, !0),
                    s.addEventListener("dragend", x, !0),
                    s.addEventListener("keydown", C, !0));
                let v = setTimeout(() => {
                    (f.setState({ phase: "dragging" }), (l.dataset.clipDragging = "true"));
                }, 0);
            },
            [p, e.id],
        );
    return (
        l.useEffect(() => {
            let e = h.current;
            if (null != e && i)
                return (
                    (e.draggable = p),
                    e.classList.add(c.sP),
                    e.addEventListener("dragstart", C),
                    () => {
                        (g.current?.(),
                            (e.draggable = !1),
                            e.classList.remove(c.sP),
                            e.removeEventListener("dragstart", C));
                    }
                );
        }, [i, p, C]),
        h
    );
}
