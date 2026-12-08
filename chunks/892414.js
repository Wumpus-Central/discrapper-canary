var r = n(582128),
    o = n(765548);
let u = r.createContext(null),
    l = r.createContext(!1),
    c = r.createContext(!1),
    i = r.createContext(null),
    s = r.createContext(null);
n.d(
    t,
    {},
    {
        Qc: u,
        VT: function (e) {
            return r.useContext(l)
                ? { ...e, renderAdjacentContent: void 0, renderOverlayContent: void 0, disableAltTextDisplay: !0 }
                : e;
        },
        b5: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                u = arguments.length > 3 ? arguments[3] : void 0,
                l = r.useContext(s),
                c = (0, o.A)(e),
                i = (0, o.A)(() => t),
                a = (0, o.A)(() => u?.());
            return (
                r.useEffect(
                    () => l?.register({ pause: c, isSeeking: i, reportsPlayback: n, onFullscreenExit: a }),
                    [l, n, c, i, a],
                ),
                l
            );
        },
        nK: i,
        oH: c,
        vL: function (e) {
            let t = r.useContext(s);
            r.useLayoutEffect(() => {
                let n = e.current;
                if (null != n) return t?.registerRoot(n);
            }, [t, e]);
        },
        wH: l,
        zR: s,
    },
);
