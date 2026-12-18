var i,
    r = n(477900),
    a = n(582128),
    s = n(503698),
    l = n.n(s),
    o = n(844222),
    d = n(451988),
    u = n(638120),
    c = (((i = c || {})[(i.TRANSLATE = 1)] = "TRANSLATE"), (i[(i.SCALE = 2)] = "SCALE"), (i[(i.FADE = 3)] = "FADE"), i);
let _ = Object.freeze({ 1: u.Tl, 2: u.hs, 3: u.Rv }),
    E = Object.freeze({ top: u.ZR, bottom: u.XI, left: u.Hn, right: u.sS, center: u.pm, window_center: u.pm });
function f(e) {
    let { position: t, type: n, children: i } = e,
        { reducedMotion: s } = a.useContext(o.C),
        c = s.enabled ? 3 : n,
        [f, A] = a.useState(null != t),
        [h] = a.useState(() => new d.Ep()),
        [I, p] = a.useState(!0),
        m = a.useRef(null);
    return (
        a.useLayoutEffect(() => {
            (m.current?.addEventListener("transitionend", () => {
                p(!1);
            }),
                setTimeout(() => {
                    p(!1);
                }, 200));
        }, []),
        a.useEffect(() => () => h.stop(), [h]),
        a.useEffect(() => {
            null != t && h.start(10, () => A(!0));
        }, [t, h]),
        (0, r.jsx)("div", {
            "data-popout-animating": I,
            className: l()(null != t ? E[t] : null, { [_[c]]: null != t, [u.Wr]: f }),
            children: i,
        })
    );
}
((f.Types = c), n.d(t, {}, { m: f }));
