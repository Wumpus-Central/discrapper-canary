var l = i(477900),
    e = i(582128),
    a = i(139033),
    d = i(477782),
    r = i(858899),
    u = i(165862),
    o = i(442433),
    c = i(820284),
    s = i(627784),
    g = i(657391),
    p = i(50268),
    x = i(727419),
    h = i(627794),
    b = i(928348),
    f = i(179832),
    m = i(364806),
    j = i(979816),
    w = i(904813),
    M = i(264349),
    A = i(652215),
    C = i(146587);
i.d(
    n,
    {},
    {
        default: function (t) {
            let { rule: n, analyticsContext: i, onSelect: I } = t,
                y = (0, h.wC)(n),
                { hasChanges: P } = (0, m.U)(),
                S = (function (t) {
                    let { editingRule: n, setEditingRule: i } = (0, m.U)();
                    return (0, l.jsx)(d.Dr, {
                        id: "edit-automod-rule",
                        label: C.intl.string(C.t.uQq6Px),
                        action: function () {
                            i(t);
                        },
                        disabled: null != n,
                    });
                })(n),
                U = (function (t) {
                    let { setEditingRule: n } = (0, m.U)(),
                        [i, u] = e.useState(!1),
                        { removeRule: o } = (0, b.wP)(t.guildId),
                        c = (0, j._x)(t.guildId, t.triggerType),
                        g = c ? C.t.XMdBLw : (0, w.R)(t.id) ? C.t["+VMxiW"] : null;
                    return (0, l.jsx)(d.Dr, {
                        id: "delete-automod-rule",
                        label: C.intl.string(C.t["92m/01"]),
                        action:
                            null != g
                                ? function () {
                                      null != g &&
                                          (0, a.A)({ title: C.intl.string(C.t.MmpqMC), subtitle: C.intl.string(g) });
                                  }
                                : async function () {
                                      if (!i && (await (0, M.ih)(t.name))) {
                                          u(!0);
                                          try {
                                              (await (0, f.nV)(t.id, t.guildId), n(null), o(t.id, t.guildId));
                                          } catch (n) {
                                              let t = new s.LG(n);
                                              (0, r.P0)({
                                                  text: t.getAnyErrorMessage() ?? C.intl.string(C.t.fEptJP),
                                                  variant: "critical",
                                              });
                                          } finally {
                                              u(!1);
                                          }
                                      }
                                  },
                    });
                })(n),
                X = (0, p.A)({ id: n.id, label: C.intl.string(C.t.F64hjn) }),
                _ = (0, g.A)({
                    applicationId: (0, h.n3)(n) ? n.triggerMetadata.applicationId : null,
                    entryPoint: "automod",
                    location: "AutomodRuleHeaderContextMenu",
                    disabled: P,
                    onSelect: () => x.A.close(),
                });
            return (0, l.jsx)(c.A, {
                context: i,
                object: A.ZSU.CONTEXT_MENU,
                children: (0, l.jsxs)(u.W, {
                    "data-menu-migrated-auto": !0,
                    navId: "automod-rule-context",
                    onClose: o.Z_,
                    "aria-label": C.intl.string(C.t.uT36So),
                    onSelect: I,
                    children: [
                        null != _ ? (0, l.jsx)(d.rX, { children: _ }) : null,
                        (0, l.jsxs)(d.rX, { children: [S, y && U] }),
                        y && (0, l.jsx)(d.rX, { children: X }),
                    ],
                }),
            });
        },
    },
);
