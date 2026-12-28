t.d(n, { r: () => d });
var u = t(582128),
    r = t(115560),
    i = t(855986),
    a = t(765548),
    o = t(260498),
    c = t(385081),
    l = t(531685);
function d(e) {
    let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "unknown",
        t = arguments.length > 2 ? arguments[2] : void 0,
        d = (0, i.bG)([o.Ay], () => null != e && null != o.Ay.getProject(e), [e]),
        s = u.useRef(null),
        h = u.useCallback((e) => {
            (s.current?.end(e), (s.current = null));
        }, []),
        w = (0, a.A)((u) => {
            let i = l.A.isFocused() && l.A.isVisible() ? "active" : "idle";
            return null != u
                ? h(u)
                : "away" === i
                  ? h("background")
                  : null == e || t?.() === !1
                    ? h("unmount")
                    : void (s.current?.projectId !== e && h("project_switch"),
                      (null != s.current || d) &&
                          ((s.current ??= (function (e, n) {
                              let t = (0, r.A)(),
                                  u = Date.now(),
                                  i = null,
                                  a = 0;
                              function o(e) {
                                  let n = Date.now();
                                  (null != i && (a += Math.max(0, n - i)), (i = e ? n : null));
                              }
                              return (
                                  (0, c.wQ)(e, n, t),
                                  {
                                      projectId: e,
                                      setActive: o,
                                      end: function (r) {
                                          o(!1);
                                          let i = Math.max(0, Date.now() - u);
                                          (0, c.fQ)(e, n, t, {
                                              duration_ms: i,
                                              active_duration_ms: Math.min(a, i),
                                              close_reason: r,
                                          });
                                      },
                                  }
                              );
                          })(e, n)),
                          s.current.setActive("active" === i)));
        });
    return (
        u.useEffect(() => w(), [w, e, d]),
        u.useEffect(() => {
            let e = (function (e) {
                let n = !1;
                function t() {
                    n || e();
                }
                function u(t) {
                    let { type: u } = t;
                    e((n = "pagehide" === u) ? "pagehide" : void 0);
                }
                return (
                    l.A.addChangeListener(t),
                    window.addEventListener("pagehide", u, { capture: !0 }),
                    window.addEventListener("pageshow", u),
                    () => {
                        (l.A.removeChangeListener(t),
                            window.removeEventListener("pagehide", u, { capture: !0 }),
                            window.removeEventListener("pageshow", u));
                    }
                );
            })(w);
            return () => {
                (e(), h("unmount"));
            };
        }, [w, h]),
        u.useCallback((e) => s.current?.projectId === e, [])
    );
}
