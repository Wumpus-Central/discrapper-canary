n(321073);
var l = n(477900),
    i = n(582128),
    r = n(503698),
    s = n.n(r),
    a = n(539451);
n(518950);
var o = n(115921);
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    getSamples: t,
                    className: n,
                    recording: r,
                    reducedMotion: u,
                    collapsing: c,
                    onCollapseComplete: d,
                } = e,
                h = i.useRef(null),
                f = i.useRef(r),
                m = i.useRef(u),
                p = i.useRef(c),
                g = i.useRef(d);
            return (
                i.useEffect(() => {
                    ((f.current = r), (m.current = u), (p.current = c), (g.current = d));
                }, [c, d, r, u]),
                i.useEffect(() => {
                    let e = h.current;
                    if (null == e) return;
                    let n = e.getContext("2d");
                    if (null == n) return;
                    let l = 0,
                        i = !1,
                        r = window.devicePixelRatio > 0 ? window.devicePixelRatio : 1,
                        s = [],
                        o = 0,
                        u = 0,
                        c = 0,
                        d = 48,
                        x = null,
                        S = null,
                        E = !1;
                    function y(e) {
                        return Math.max(0, Math.min(1, e / 255));
                    }
                    function A(e, t) {
                        let n = new a.A(t ? 0 : e);
                        return (t && n.animateTo(e), { target: e, animator: n });
                    }
                    return (
                        (l = requestAnimationFrame(function a(h) {
                            if (i) return;
                            let C = null == x ? 0 : Math.min(h - x, 100);
                            x = h;
                            let { clientWidth: I, clientHeight: b } = e;
                            ((e.width !== I * r || e.height !== b * r) && ((e.width = I * r), (e.height = b * r)),
                                n.clearRect(0, 0, e.width, e.height),
                                (n.fillStyle = window.getComputedStyle(e).color));
                            let N = t() ?? [];
                            (!(function (e, t) {
                                if (e === o) return;
                                let n = (s.length > 0 ? s : t.map((e) => A(y(e), !1))).slice(-e);
                                ((s = Array.from({ length: Math.max(0, e - n.length) }, () => A(0, !1)).concat(n)),
                                    (o = e),
                                    (c = s[s.length - 1]?.target ?? 0));
                            })(Math.max(1, Math.ceil(I / 6) + 2), N),
                                N.length < u && ((s = Array.from({ length: o }, () => A(0, !1))), (c = 0), (d = 48)),
                                (u = N.length));
                            let v = N.length > 0 ? y(N[N.length - 1]) : c;
                            if (f.current)
                                for (d += C; d >= 48;) {
                                    var T;
                                    ((c += (v - c) * 0.45),
                                        (T = c),
                                        s.push(A(T, !m.current)),
                                        s.length > o && s.splice(0, s.length - o),
                                        (d -= 48));
                                }
                            else d = Math.min(48, d + C);
                            let k = e.width,
                                _ = e.height,
                                j = 6 * r,
                                R = 2 * r,
                                O = +r,
                                P = 24 * r,
                                L = 2 * r,
                                w = f.current && !m.current ? j * (1 - d / 48) : 0,
                                D = k - s.length * j + w;
                            !p.current || m.current ? ((S = null), (E = !1)) : null == S && (S = h);
                            let M = null == S ? null : h - S;
                            (null != M && M >= 100 && !E && ((E = !0), g.current?.()), n.beginPath());
                            for (let e = 0; e < s.length; e++) {
                                let t = s[e],
                                    l = m.current ? t.target : Math.max(0, t.animator.getCurrentValue()),
                                    i = s.length > 1 ? (e / (s.length - 1)) * 40 : 0,
                                    r = null == M ? 0 : Math.max(0, Math.min((M - i) / 60, 1)),
                                    a = l * (1 - r * r) * (P - L) + L,
                                    o = D + e * j,
                                    u = (_ - a) / 2;
                                n.roundRect(o, u, R, a, O);
                            }
                            (n.fill(), (l = requestAnimationFrame(a)));
                        })),
                        () => {
                            ((i = !0), cancelAnimationFrame(l));
                        }
                    );
                }, [t]),
                (0, l.jsx)("canvas", { ref: h, className: s()(o.J, n), "aria-hidden": !0 })
            );
        },
    },
);
