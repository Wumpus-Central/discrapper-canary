var a = n(477900),
    r = n(582128),
    i = n(66455),
    l = n(607470),
    s = n(609174),
    o = n(825245),
    u = n(367974),
    c = n(665039),
    d = n(292490);
function m(e) {
    let { isStatic: t = !1, children: n, ref: r, ...i } = e;
    return t
        ? (0, a.jsx)(p, { ref: r, children: n })
        : (0, a.jsxs)(f, { ref: r, ...i, children: [n, (0, a.jsx)(o.L, {})] });
}
function p(e) {
    let { children: t, ref: n } = e,
        i = (0, s.Y_)();
    return (
        r.useImperativeHandle(n, () => ({ releaseSource() {}, seek() {} }), []),
        (0, a.jsxs)("div", {
            className: d.Q,
            children: [
                (0, a.jsx)("img", { alt: "", src: i.thumbnail, className: d.f, loading: "lazy" }),
                t,
                (0, a.jsx)(o.L, {}),
            ],
        })
    );
}
function f(e) {
    let {
            isPlaying: t = !1,
            scrubOnHover: n = !1,
            preload: o = "metadata",
            onProgressChange: m,
            children: p,
            ref: f,
        } = e,
        v = (0, s.Y_)(),
        h = r.useRef(null),
        x = (0, i.A)(v.editMetadata?.start ?? 0),
        g = (0, c.j)(v),
        y = 0 === v.length,
        b = r.useCallback(
            (e) => {
                let t = h.current;
                if (null == t) return;
                let n = v.editMetadata?.start ?? 0,
                    a = v.editMetadata?.end ?? t.duration;
                t.currentTime = Math.max(0, x.current + ((a - n) * e) / 100);
            },
            [h, x, v],
        );
    r.useImperativeHandle(
        f,
        () => ({
            releaseSource() {
                (0, u.A)(h.current);
            },
            seek(e) {
                b(e);
            },
        }),
        [b],
    );
    let C = r.useCallback(
            (e) => {
                if (!n || null == h.current) return;
                let t = h.current.getBoundingClientRect();
                b(((e.clientX - t.left) / t.width) * 100);
            },
            [h, n, b],
        ),
        j = r.useRef(null),
        A = r.useRef(t);
    return (
        r.useEffect(() => {
            if (((A.current = t), y)) return;
            let e = h.current;
            if (null != e)
                if (t) {
                    if (!e.paused) return;
                    e.currentTime = x.current;
                    let t = e.play();
                    ((j.current = t), t.catch(() => {}));
                } else {
                    let t = j.current;
                    ((j.current = null), null != t ? t.then(() => A.current || e.pause()).catch(() => {}) : e.pause());
                }
        }, [t, h, y, x]),
        r.useEffect(() => {
            if (y || null == g) return;
            let e = h.current;
            if (null != e)
                return () => {
                    (0, u.A)(e);
                };
        }, [g, h, y]),
        r.useEffect(() => {
            let e = h?.current;
            if (null == e || y || null == m) return;
            let t = null;
            function n() {
                if (null == e || null == m) return;
                if (e.paused || e.ended) {
                    ((t = null), m(0));
                    return;
                }
                let a = v.editMetadata?.start ?? 0,
                    r = v.editMetadata?.end ?? e.duration,
                    i = ((e.currentTime - a) / (r - a)) * 100;
                (m(isNaN(i) ? 0 : Math.max(0, Math.min(100, i))), (t = requestAnimationFrame(n)));
            }
            function a() {
                null == t && (t = requestAnimationFrame(n));
            }
            function r() {
                null != m && null != t && (cancelAnimationFrame(t), (t = null), m(0));
            }
            return (
                e.addEventListener("play", a),
                e.addEventListener("pause", r),
                e.addEventListener("ended", r),
                e.paused || a(),
                () => {
                    (null != t && (cancelAnimationFrame(t), m(0)),
                        e.removeEventListener("play", a),
                        e.removeEventListener("pause", r),
                        e.removeEventListener("ended", r));
                }
            );
        }, [h, y, v.editMetadata, m]),
        (0, a.jsxs)("div", {
            className: d.Q,
            onMouseMove: C,
            children: [
                y
                    ? (0, a.jsx)("img", { alt: "", src: v.thumbnail, className: d.f, loading: "lazy" })
                    : null != g
                      ? (0, a.jsx)(l.A, {
                            preload: o,
                            poster: v.thumbnail,
                            muted: !0,
                            src: g,
                            loop: !0,
                            className: d.f,
                            ref: h,
                        })
                      : null,
                p,
            ],
        })
    );
}
((m.displayName = "ClipThumbnail"),
    (p.displayName = "ClipStaticThumbnail"),
    (f.displayName = "ClipDynamicThumbnail"),
    n.d(t, {}, { d: m }));
