n.d(t, { A: () => T });
var i = n(477900),
    r = n(582128),
    a = n(554146),
    s = n(192308),
    l = n(404938),
    o = n(522978),
    d = n(826673),
    u = n(24898),
    c = n(129230),
    _ = n(855986),
    E = n(643501),
    f = n(464251);
function A(e) {
    let { body: t, dismissCallback: n, errorCodeMessage: a } = e,
        s = (0, _.bG)([E.default], () => E.default.getRemoteSessionId());
    return (r.useEffect(() => {
        null != s && n();
    }, [s, n]),
    null == a)
        ? t
        : (0, i.jsxs)(i.Fragment, { children: [t, (0, i.jsx)("div", { className: f.F, children: a })] });
}
var h = n(544105),
    I = n(652215),
    p = n(146587);
let m = "game_console_alert_modal",
    g = "game_console_ptt_alert_modal",
    T = {
        maybeShowPTTAlert(e) {
            if (u.Ay.getMode() !== I.TBI.PUSH_TO_TALK || (0, d.k8)(a.M.CONSOLE_PTT_DISABLE_ALERT))
                return Promise.resolve();
            let t = {
                [I.fg2.XBOX]: p.intl.string(p.t.bVZ7vy),
                [I.fg2.PLAYSTATION]: p.intl.string(p.t["6iqUsf"]),
                [I.fg2.PLAYSTATION_STAGING]: p.intl.string(p.t["6iqUsf"]),
            }[e];
            return null == t
                ? Promise.resolve()
                : new Promise((e) => {
                      function n() {
                          ((0, d.Dr)(a.M.CONSOLE_PTT_DISABLE_ALERT), e());
                      }
                      function r(e) {
                          return (0, i.jsx)(l.a, {
                              ...e,
                              title: t,
                              subtitle: p.intl.string(p.t.bL21zs),
                              actions: [{ text: p.intl.string(p.t.BddRzS), onClick: n }],
                          });
                      }
                      (0, s.kB)(g) ? (0, s.zb)(g, (e) => r(e)) : (0, s.mM)(async () => (e) => r(e), { modalKey: g });
                  });
        },
        showSelfDismissableAlert(e) {
            let { title: t, body: n, errorCodeMessage: r, reconnectPlatformType: a } = e,
                d = (0, i.jsx)(A, { body: n, errorCodeMessage: r, dismissCallback: () => (0, s.Oo)(m) });
            function u() {
                null != a &&
                    ((0, o.A)({ platformType: a }),
                    c.default.track(I.HAw.ACCOUNT_LINK_STEP, {
                        previous_step: h.yM,
                        current_step: "desktop oauth",
                        platform_type: a,
                    }));
            }
            function _(e) {
                return (0, i.jsx)(l.a, {
                    ...e,
                    title: t,
                    actions: [{ text: p.intl.string(p.t.BddRzS), onClick: u }],
                    children: d,
                });
            }
            (0, s.kB)(m) ? (0, s.zb)(m, (e) => _(e)) : (0, s.mM)(async () => (e) => _(e), { modalKey: m });
        },
    };
