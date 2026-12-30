var i = n(477900),
    l = n(582128),
    r = n(855986),
    s = n(31728),
    a = n(869146),
    u = n(203982),
    o = n(933958),
    d = n(969151),
    c = n(108959),
    h = n(902439),
    g = n(5867),
    f = n(652215);
n.d(
    t,
    {},
    {
        A: function (e) {
            let t,
                { embedId: n, className: A, style: I } = e,
                E = (0, r.bG)([a.A], () => a.A.getWindow(f.MLl.CHANNEL_CALL_POPOUT)),
                m = (0, h.A)(),
                S = (0, r.bG)([o.Ay], () => o.Ay.getActivityPanelMode());
            t = null == m || (0, c.A)((0, d.H)(m.location)) || S !== g.Gd.PANEL ? (E?.window ?? window) : window;
            let _ = l.useRef(null),
                p = l.useMemo(() => {
                    let e = null;
                    return () => {
                        null == e &&
                            (e = t.requestAnimationFrame(() => {
                                ((0, s.I_)(n, _.current?.getBoundingClientRect() ?? null), (e = null));
                            }));
                    };
                }, [n, t]);
            return (
                l.useEffect(
                    () => (
                        t.addEventListener("resize", p),
                        u._.subscribe(f.jej.REMEASURE_TARGET, p),
                        () => {
                            (t.removeEventListener("resize", p), u._.unsubscribe(f.jej.REMEASURE_TARGET, p));
                        }
                    ),
                    [p, t],
                ),
                l.useLayoutEffect(() => {
                    let e = _.current;
                    if (null == e) return;
                    let t = e.ownerDocument.defaultView;
                    if (null == t) return;
                    p();
                    let i = new t.ResizeObserver(p);
                    return (
                        i.observe(e),
                        () => {
                            (i.disconnect(), (0, s.I_)(n, null));
                        }
                    );
                }, [n, p]),
                (0, i.jsx)("div", { ref: _, style: I, className: A })
            );
        },
    },
);
