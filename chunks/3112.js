var n = r(980807),
    i = r(333007),
    a = r(582128),
    o = r(811390),
    s = r(808529);
let l = (0, a.createContext)(null),
    u = (0, a.forwardRef)(function (e, t) {
        let { name: r, isVisible: u = !0, children: c, className: d, style: f, render: h, ...p } = e,
            [m, g] = (0, a.useState)(u ? "visible" : "hidden"),
            y = (0, a.useContext)(l);
        if (!y) throw Error("<SharedElement> must be rendered inside a <SharedElementTransition>");
        (u && "hidden" === m && g("visible"),
            (t = (0, s.U)(t)),
            (0, o.N)(() => {
                let e = t.current,
                    n = y.current,
                    a = n[r],
                    o = null;
                if (e && u && a) {
                    g("visible");
                    let t = e.getAnimations(),
                        i = a.style.map((t) => {
                            let [r, n] = t,
                                i = e.style[r];
                            if ("translate" === r) {
                                let t = a.rect,
                                    r = e.getBoundingClientRect(),
                                    n = t.left - r?.left,
                                    i = t.top - r?.top;
                                e.style.translate = `${n}px ${i}px`;
                            } else e.style[r] = n;
                            return [r, i];
                        });
                    for (let r of e.getAnimations()) t.includes(r) || r.cancel();
                    ((o = requestAnimationFrame(() => {
                        for (let [t, r] of ((o = null), i)) e.style[t] = r;
                    })),
                        delete n[r]);
                } else
                    e && u && !a
                        ? (queueMicrotask(() => (0, i.flushSync)(() => g("entering"))),
                          (o = requestAnimationFrame(() => {
                              ((o = null), g("visible"));
                          })))
                        : e &&
                          !u &&
                          queueMicrotask(() => {
                              n[r]
                                  ? (delete n[r],
                                    (0, i.flushSync)(() => g("exiting")),
                                    Promise.all(e.getAnimations().map((e) => e.finished))
                                        .then(() => g("hidden"))
                                        .catch(() => {}))
                                  : g("hidden");
                          });
                return () => {
                    if ((null != o && cancelAnimationFrame(o), e && e.isConnected && !e.hasAttribute("data-exiting"))) {
                        let t = window.getComputedStyle(e);
                        if ("none" !== t.transitionProperty) {
                            let i = t.transitionProperty.split(/\s*,\s*/);
                            n[r] = { rect: e.getBoundingClientRect(), style: i.map((e) => [e, t[e]]) };
                        }
                    }
                };
            }, [t, y, r, u]));
        let v = (0, n.Sl)({
            children: c,
            className: d,
            style: f,
            render: h,
            values: { isEntering: "entering" === m, isExiting: "exiting" === m },
        });
        return "hidden" === m
            ? null
            : a.createElement(n.tT.div, {
                  ...p,
                  ...v,
                  ref: t,
                  "data-entering": "entering" === m || void 0,
                  "data-exiting": "exiting" === m || void 0,
              });
    });
r.d(
    t,
    {},
    {
        D: function (e) {
            let t = (0, a.useRef)({});
            return a.createElement(l.Provider, { value: t }, e.children);
        },
        e: u,
    },
);
