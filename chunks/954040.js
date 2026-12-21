n.d(t, { Q: () => N, Y: () => S });
var i,
    r,
    a = n(477900),
    s = n(582128),
    l = n(289873),
    o = n(964486),
    d = n(453903),
    u = n(503698),
    c = n.n(u),
    _ = n(844222),
    E = n(451988),
    f = n(638120),
    A = (((i = A || {})[(i.TRANSLATE = 1)] = "TRANSLATE"), (i[(i.SCALE = 2)] = "SCALE"), (i[(i.FADE = 3)] = "FADE"), i);
let h = Object.freeze({ 1: f.Tl, 2: f.hs, 3: f.Rv }),
    I = Object.freeze({ top: f.ZR, bottom: f.XI, left: f.Hn, right: f.sS, center: f.pm, window_center: f.pm });
function p(e) {
    let { position: t, type: n, children: i } = e,
        { reducedMotion: r } = s.useContext(_.C),
        l = r.enabled ? 3 : n,
        [o, d] = s.useState(null != t),
        [u] = s.useState(() => new E.Ep()),
        [A, p] = s.useState(!0),
        m = s.useRef(null);
    return (
        s.useLayoutEffect(() => {
            (m.current?.addEventListener("transitionend", () => {
                p(!1);
            }),
                setTimeout(() => {
                    p(!1);
                }, 200));
        }, []),
        s.useEffect(() => () => u.stop(), [u]),
        s.useEffect(() => {
            null != t && u.start(10, () => d(!0));
        }, [t, u]),
        (0, a.jsx)("div", {
            "data-popout-animating": A,
            className: c()(null != t ? I[t] : null, { [h[l]]: null != t, [f.Wr]: o }),
            children: i,
        })
    );
}
p.Types = A;
var m = n(38568),
    g = (((r = g || {}).NONE = "1"), (r.TRANSLATE = "2"), (r.SCALE = "3"), (r.FADE = "4"), r);
let T = Object.freeze({ 2: p.Types.TRANSLATE, 3: p.Types.SCALE, 4: p.Types.FADE });
class S extends s.Component {
    static Animation = g;
    ref = s.createRef();
    render() {
        let {
            children: e,
            shouldShow: t,
            onRequestOpen: n,
            onRequestClose: i,
            align: r,
            fixed: s,
            useRawTargetDimensions: l,
            onShiftClick: o,
            positionKey: u,
            popoutKey: c,
            preload: _,
            loadingComponent: E,
            disablePointerEvents: f,
            ignoreModalClicks: A,
            scrollBehavior: h,
            useMouseEnter: I,
            renderPopout: p,
            layerContext: m,
            position: g = "right",
            autoInvert: T = !0,
            nudgeAlignIntoViewport: S = !0,
            avoidancePadding: N,
            spacing: C = 8,
            clickTrap: O = !1,
        } = this.props;
        return (0, a.jsx)(d.$, {
            ref: this.ref,
            targetElementRef: this.props.targetElementRef,
            preload: _,
            loadingComponent: E,
            position: g,
            align:
                null != r
                    ? r
                    : (function (e) {
                          switch (e) {
                              case "top":
                              case "bottom":
                                  return "left";
                              case "left":
                              case "right":
                                  return "top";
                              case "center":
                              case "window_center":
                                  return "center";
                          }
                          throw Error(`Unexpected position: ${e}`);
                      })(g),
            autoInvert: T,
            fixed: s,
            nudgeAlignIntoViewport: S,
            avoidancePadding: N,
            useRawTargetDimensions: l,
            renderPopout: this.renderPopout,
            spacing: C,
            shouldShow: null != p && t,
            onRequestOpen: n,
            onRequestClose: i,
            onShiftClick: o,
            positionKey: u,
            popoutKey: c,
            disablePointerEvents: f,
            ignoreModalClicks: A,
            scrollBehavior: h,
            useMouseEnter: I,
            layerContext: m,
            clickTrap: O,
            children: e,
        });
    }
    renderPopout = (e) => {
        let { renderPopout: t, animation: n = "2", animationPosition: i } = this.props;
        switch ((null != i && null != e.position && (e.position = i), n)) {
            case "2":
            case "3":
            case "4":
                return (0, a.jsx)(p, { position: e.position, type: T[n], children: t(e) });
            case "1":
                return t(e);
        }
        throw Error(`Unsupported animation config: ${JSON.stringify(n)}`);
    };
}
function N(e) {
    let { renderPopout: t, ...n } = e,
        i = s.useRef(null),
        [r, d] = s.useState(0);
    function u() {
        return (
            (async function () {
                if (!c.current) {
                    c.current = !0;
                    let e = setTimeout(() => {
                            (f(() => _), d((e) => e + 1));
                        }, 300),
                        n = await t();
                    (f(() => n), d((e) => e + 1), clearTimeout(e));
                }
            })(),
            (0, a.jsx)(a.Fragment, {})
        );
    }
    (s.useLayoutEffect(() => {
        r > 0 && i.current?.ref?.current?.layerRef?.current?.updatePosition();
    }, [r]),
        (0, o.Ay)(() => {
            let e = setTimeout(t, 20 + 20 * Math.random());
            return () => clearTimeout(e);
        }));
    let c = s.useRef(!1);
    function _() {
        let e = i.current?.ref?.current?.domElementRef?.current,
            t = Math.max(100, null == e ? 100 : e.offsetWidth - 20);
        return (0, a.jsx)("div", { className: m.w, style: { width: t }, children: (0, a.jsx)(l.y, {}) });
    }
    let [E, f] = s.useState(() => u),
        A = s.useRef(u);
    return (
        s.useEffect(() => {
            A.current = u;
        }),
        s.useEffect(() => {
            c.current
                ? t().then((e) => {
                      (f(() => e), d((e) => e + 1));
                  })
                : f(() => A.current);
        }, [t]),
        (0, a.jsx)(S, { ref: i, ...n, renderPopout: E })
    );
}
N.Animation = g;
