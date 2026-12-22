n.d(t, { YG: () => A, bd: () => E, zp: () => C, jB: () => v, Oc: () => x, Zs: () => h, Td: () => g, bg: () => p });
var i = n(582128),
    l = n(196765),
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
    f = (0, l.v)(() => ({ phase: "idle" }));
function p() {
    return f((e) => "idle" !== e.phase);
}
function g() {
    return f((e) => "dragging" === e.phase);
}
function h(e) {
    let t = p(),
        n = i.useRef(!1);
    return (
        i.useLayoutEffect(() => {
            t ? (n.current = !0) : n.current && ((n.current = !1), e());
        }, [t, e]),
        g()
    );
}
function A() {
    let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
    m?.finish(e);
}
function C() {
    return null != m;
}
function v(e) {
    return (0, a.xl)() && e.types.includes(d) && s.getConfig({ location: "isClipDrag" }).enabled;
}
function E(e) {
    if (!v(e)) return;
    let t = e.getData(d);
    if (m?.clipId !== t) return;
    let n = o.Ay.getClipById(t);
    if (null != n && !0 !== n.pending && !(o.Ay.getExportingClipIds().size > 0)) return n;
}
function x(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        { enabled: n } = s.useConfig({ location: "useClipDrag" }),
        l = (0, a.xl)() && n,
        p = l && !t && !0 !== e.pending,
        g = i.useRef(null),
        h = i.useRef(null),
        C = i.useCallback(
            (t) => {
                let n = (0, r.vq)(t.target, Element)
                        ? t.target.closest('button, a, [role="button"], [data-clips-progress], [data-clips-avatars]')
                        : null,
                    i = g.current,
                    l = null != n && n !== i && i?.contains(n) === !0;
                if (!p || l || null == i || null == t.dataTransfer || o.Ay.getExportingClipIds().size > 0)
                    return void t.preventDefault();
                (A(),
                    t.dataTransfer.clearData(),
                    t.dataTransfer.setData(d, e.id),
                    (t.dataTransfer.effectAllowed = "copy"),
                    t.stopPropagation());
                let a = (0, u.v)(i, t),
                    s = i.ownerDocument,
                    c = (e) => {
                        null != e.dataTransfer && (e.dataTransfer.dropEffect = "none");
                    },
                    C = (e) => {
                        "Escape" === e.key && (e.preventDefault(), e.stopPropagation(), E());
                    },
                    v = () => E(),
                    E = function () {
                        let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                        (clearTimeout(x),
                            a(e),
                            s.removeEventListener("dragover", c, !0),
                            s.removeEventListener("dragend", v, !0),
                            s.removeEventListener("keydown", C, !0),
                            delete i.dataset.clipDragging,
                            (m = null),
                            f.setState({ phase: "idle" }),
                            (h.current = null));
                    };
                ((m = { clipId: e.id, finish: E }),
                    f.setState({ phase: "starting" }),
                    (h.current = E),
                    s.addEventListener("dragover", c, !0),
                    s.addEventListener("dragend", v, !0),
                    s.addEventListener("keydown", C, !0));
                let x = setTimeout(() => {
                    (f.setState({ phase: "dragging" }), (i.dataset.clipDragging = "true"));
                }, 0);
            },
            [p, e.id],
        );
    return (
        i.useEffect(() => {
            let e = g.current;
            if (null != e && l)
                return (
                    (e.draggable = p),
                    e.classList.add(c.sP),
                    e.addEventListener("dragstart", C),
                    () => {
                        (h.current?.(),
                            (e.draggable = !1),
                            e.classList.remove(c.sP),
                            e.removeEventListener("dragstart", C));
                    }
                );
        }, [l, p, C]),
        g
    );
}
