t.d(r, { A: () => s });
var u = t(477900),
    l = t(582128),
    a = t(333007),
    n = t(944100);
function s(e) {
    let { frameId: r, level: t, className: s, overlay: c, allowBackgroundAudio: o = !1 } = e,
        i = l.useRef(null),
        d = l.useMemo(() => (o ? { allowBackgroundAudio: !0 } : void 0), [o]);
    (l.useLayoutEffect(() => {
        let e = i.current;
        if (null != e)
            return (
                n.A.registerFrameTarget(r, e, t, d),
                () => {
                    n.A.removeFrameTarget(r, e);
                }
            );
    }, [r, t]),
        l.useLayoutEffect(() => {
            let e = i.current;
            null != e && n.A.updateFrameTargetState(r, e, d);
        }, [r, t, d]));
    let p = l.useSyncExternalStore(n.A.subscribe, () => n.A.getFrameEntry(r)?.overlay ?? null);
    return (0, u.jsxs)(u.Fragment, {
        children: [
            (0, u.jsx)("div", { ref: i, className: s, style: { pointerEvents: "none" } }),
            null != c && null != p ? (0, a.createPortal)(c, p) : null,
        ],
    });
}
