r.r(t);
var n = r(477900),
    u = r(582128),
    s = r(892414),
    a = r(76788);
r.d(
    t,
    {},
    {
        default: function (e) {
            let {
                    className: t,
                    src: r,
                    playing: d,
                    preload: l = "",
                    onEnded: f,
                    onLoadedMetadata: i,
                    onError: o,
                    muted: c,
                    volume: v,
                    playbackRate: p,
                    ref: E,
                } = e,
                m = u.useContext(s.zR),
                L = u.useRef(null),
                [h] = u.useState(() => {
                    let e = new a.A.OGVPlayer();
                    return ((e.preload = l), (e.controls = !1), e);
                });
            return (
                u.useEffect(() => {
                    if (null == m) return;
                    let e = () => m.playback(h, !0),
                        t = () => m.playback(h, !1);
                    for (let r of (h.addEventListener("playing", e), ["pause", "ended", "error"]))
                        h.addEventListener(r, t);
                    return () => {
                        for (let r of (h.removeEventListener("playing", e), ["pause", "ended", "error"]))
                            h.removeEventListener(r, t);
                    };
                }, [m, h]),
                u.useImperativeHandle(E, () => h, [h]),
                u.useEffect(() => {
                    let e = L.current;
                    if (null != h && null != e)
                        return (
                            e.appendChild(h),
                            () => {
                                e.removeChild(h);
                            }
                        );
                }, [h]),
                u.useEffect(() => {
                    h.src = r;
                }, [h, r]),
                u.useEffect(() => {
                    h.preload = l;
                }, [h, l]),
                u.useEffect(() => {
                    void 0 !== d &&
                        (d
                            ? setTimeout(() => {
                                  h.play();
                              }, 0)
                            : setTimeout(() => {
                                  h.pause();
                              }, 0));
                }, [r, h, d]),
                u.useEffect(() => {
                    void 0 !== c && (h.muted = c);
                }, [h, c]),
                u.useEffect(() => {
                    void 0 !== v && (h.volume = v);
                }, [h, v]),
                u.useEffect(() => {
                    null != p && (h.playbackRate = p);
                }, [h, p]),
                u.useEffect(() => {
                    if (null != f)
                        return (
                            h.addEventListener("ended", f),
                            () => {
                                h.removeEventListener("ended", f);
                            }
                        );
                }, [h, f]),
                u.useEffect(() => {
                    if (null != i)
                        return (
                            h.addEventListener("loadedmetadata", i),
                            () => {
                                h.removeEventListener("loadedmetadata", i);
                            }
                        );
                }, [h, i]),
                u.useEffect(() => {
                    if (null != o)
                        return (
                            h.addEventListener("error", o),
                            () => {
                                h.removeEventListener("error", o);
                            }
                        );
                }, [h, o]),
                (0, n.jsx)("div", { ref: L, className: t })
            );
        },
    },
);
