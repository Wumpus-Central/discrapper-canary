var o = t(477900),
    i = t(582128),
    s = t(855986),
    l = t(442433),
    u = t(596556),
    r = t(686507),
    d = t(381991),
    p = t(260498),
    b = t(174865),
    c = t(119199),
    a = t(738604),
    h = t(752605),
    A = t(557175),
    _ = t(95264),
    f = t(465080);
t.d(
    n,
    {},
    {
        default: function (e) {
            let { projectId: n, guildId: t, onExport: j, onImport: x } = e,
                y = (0, s.bG)([p.Ay], () => p.Ay.getProject(n), [n]),
                C = null != y && (0, p.jf)(y),
                k = (0, s.bG)([u.Ay], () => "open" === u.Ay.getConnState(n), [n]);
            i.useEffect(() => {
                C && (0, u.ensureConnection)(n);
            }, [C, n]);
            let { publishOptions: m, publish: v, state: g, text: P } = (0, A.A)(n, t, !k),
                w = (0, h.A)(n, v, m);
            return null == y
                ? null
                : (0, o.jsx)(a.bI.Provider, {
                      value: m,
                      children: (0, o.jsx)(c.z, {
                          ...(0, b.A)(y, t),
                          onPublish: "action_needed" === g || "publishing" === g ? () => w("context_menu") : void 0,
                          publishLabel: P,
                          publishDisabled: null == v || v.disabled,
                          onRemix: () => (0, _.A)(y, t),
                          onExport: j,
                          onImport: x,
                          onHistory: () => {
                              !(0, r.N)(n) && (0, d.A)(n, "project_list");
                          },
                          onDismiss: () => (0, f.tb)(n),
                          onCloseMenu: l.Z_,
                      }),
                  });
        },
    },
);
