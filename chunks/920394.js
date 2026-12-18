var i = n(477900),
    l = n(582128),
    r = n(855986),
    o = n(442433),
    u = n(596556),
    c = n(686507),
    s = n(381991),
    a = n(260498),
    d = n(174865),
    P = n(119199),
    b = n(738604),
    y = n(752605),
    h = n(557175),
    v = n(95264),
    j = n(802645);
n.d(
    t,
    {},
    {
        default: function (e) {
            let { projectId: t, guildId: n, onExport: p, onImport: C } = e,
                A = (0, r.bG)([a.Ay], () => a.Ay.getProject(t), [t]),
                _ = null != A && (0, a.jf)(A),
                f = (0, r.bG)([u.Ay], () => "open" === u.Ay.getConnState(t), [t]);
            l.useEffect(() => {
                _ && (0, u.ensureConnection)(t);
            }, [_, t]);
            let { publishOptions: E, publish: m, state: g, text: S } = (0, h.A)(t, n, !f),
                T = (0, y.A)(t, m, E);
            return null == A
                ? null
                : (0, i.jsx)(b.bI.Provider, {
                      value: E,
                      children: (0, i.jsx)(P.z, {
                          ...(0, d.A)(A, n),
                          onPublish: "action_needed" === g || "publishing" === g ? () => T("context_menu") : void 0,
                          publishLabel: S,
                          publishDisabled: null == m || m.disabled,
                          onRemix: () => (0, v.A)(A, n),
                          onExport: p,
                          onImport: C,
                          onHistory: () => {
                              !(0, c.N)(t) && (0, s.A)(t, "project_list");
                          },
                          onDismiss: () => (0, j.tb)(t),
                          onCloseMenu: o.Z_,
                      }),
                  });
        },
    },
);
