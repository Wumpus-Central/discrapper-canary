(n.d(t, { A: () => A }), n(508300));
var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(607470),
    o = n(855986),
    d = n(775602),
    u = n(531685),
    c = n(253292),
    _ = n(351952),
    E = n(88686),
    f = n(431939);
function A(e) {
    let t,
        n,
        { nameplate: a, hovered: l, selected: c, content: A, placement: I } = e,
        p = (0, _._)(A, a, l, c, I),
        m =
            ((t = (0, o.bG)([u.A], () => u.A.isFocused())),
            (n = (0, o.bG)([d.Ay], () => d.Ay.useReducedMotion)),
            !!t && !n && ((l || c) ?? !1)),
        g = r.useRef(null == a);
    return (r.useEffect(() => {
        g.current || null != a || (g.current = !0);
    }, [a]),
    null == a)
        ? null
        : (0, i.jsx)("div", {
              className: s()(f.kL, { [f.qG]: g.current, [f.WB]: I === E.u.ACCOUNT }),
              style: { background: p.background },
              "aria-hidden": !0,
              children: (0, i.jsx)(h, {
                  nameplate: a,
                  className: s()(f._8, {
                      [f.PT]: l,
                      [f.wH]: c,
                      [f.ct]: I === E.u.ACCOUNT,
                      [f.VH]: I === E.u.PREVIEW,
                      [f.Hh]: I === E.u.MINI_PREVIEW,
                      [f.Ix]: I === E.u.CHANNEL,
                  }),
                  style: { maskImage: p.maskImage },
                  animate: m,
                  loop: !0 === m && !0 === l,
              }),
          });
}
function h(e) {
    let { nameplate: t, className: n, style: r, animate: a, loop: s } = e,
        { staticImageUrl: l, animatedImageUrl: o, videoUrl: d } = (0, c.K)(t);
    if (null == l) return null;
    if (null != d)
        return (0, i.jsx)(I, { animatedAsset: d, staticAsset: l, animate: a, loop: s, style: r, className: n });
    let u = a && null != o ? o : l;
    return (0, i.jsx)(p, { asset: u, className: n, style: r });
}
function I(e) {
    let { staticAsset: t, animatedAsset: n, animate: a, loop: s, className: o, style: d } = e,
        u = r.useRef(null);
    return (
        r.useEffect(() => {
            null != u.current &&
                (a || s
                    ? u.current.play()?.catch((e) => {
                          if (!(e instanceof DOMException && "AbortError" === e.name)) throw e;
                      })
                    : u.current.pause());
        }, [a, s]),
        (0, i.jsx)("div", {
            className: f.j,
            style: d,
            children: (0, i.jsx)(l.A, {
                src: n,
                poster: t,
                preload: "none",
                ref: u,
                playsInline: !0,
                loop: s,
                controls: !1,
                className: o,
                tabIndex: -1,
            }),
        })
    );
}
function p(e) {
    let { asset: t, className: n, style: r } = e;
    return (0, i.jsx)("img", { src: t, className: n, style: r, alt: "" });
}
