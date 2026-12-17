t.d(r, { A: () => a });
var n = t(477900),
    l = t(582128),
    s = t(333007),
    u = t(944100);
function a(e) {
    let { frameId: r, level: t, className: a, overlay: c } = e,
        i = l.useRef(null);
    l.useLayoutEffect(() => {
        let e = i.current;
        if (null != e)
            return (
                u.A.registerFrameTarget(r, e, t, void 0),
                () => {
                    u.A.removeFrameTarget(r, e);
                }
            );
    }, [r, t]);
    let o = l.useSyncExternalStore(u.A.subscribe, () => u.A.getFrameEntry(r)?.overlay ?? null);
    return (0, n.jsxs)(n.Fragment, {
        children: [
            (0, n.jsx)("div", { ref: i, className: a, style: { pointerEvents: "none" } }),
            null != c && null != o ? (0, s.createPortal)(c, o) : null,
        ],
    });
}
