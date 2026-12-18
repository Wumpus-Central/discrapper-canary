var l = n(477900),
    e = n(582128),
    r = n(139033),
    a = n(477782),
    d = n(858899),
    u = n(165862),
    s = n(442433),
    c = n(820284),
    o = n(627784),
    g = n(50268),
    h = n(627794),
    x = n(928348),
    f = n(179832),
    p = n(364806),
    b = n(979816),
    j = n(904813),
    m = n(264349),
    w = n(652215),
    C = n(146587);
n.d(
    i,
    {},
    {
        default: function (t) {
            let { rule: i, analyticsContext: n, onSelect: M } = t,
                y = (0, h.wC)(i),
                I = (function (t) {
                    let { editingRule: i, setEditingRule: n } = (0, p.U)();
                    return (0, l.jsx)(a.Dr, {
                        id: "edit-automod-rule",
                        label: C.intl.string(C.t.uQq6Px),
                        action: function () {
                            n(t);
                        },
                        disabled: null != i,
                    });
                })(i),
                _ = (function (t) {
                    let { setEditingRule: i } = (0, p.U)(),
                        [n, u] = e.useState(!1),
                        { removeRule: s } = (0, x.wP)(t.guildId),
                        c = (0, b._x)(t.guildId, t.triggerType),
                        g = c ? C.t.XMdBLw : (0, j.R)(t.id) ? C.t["+VMxiW"] : null;
                    return (0, l.jsx)(a.Dr, {
                        id: "delete-automod-rule",
                        label: C.intl.string(C.t["92m/01"]),
                        action:
                            null != g
                                ? function () {
                                      null != g &&
                                          (0, r.A)({ title: C.intl.string(C.t.MmpqMC), subtitle: C.intl.string(g) });
                                  }
                                : async function () {
                                      if (!n && (await (0, m.ih)(t.name))) {
                                          u(!0);
                                          try {
                                              (await (0, f.nV)(t.id, t.guildId), i(null), s(t.id, t.guildId));
                                          } catch (i) {
                                              let t = new o.LG(i);
                                              (0, d.P0)({
                                                  text: t.getAnyErrorMessage() ?? C.intl.string(C.t.fEptJP),
                                                  variant: "critical",
                                              });
                                          } finally {
                                              u(!1);
                                          }
                                      }
                                  },
                    });
                })(i),
                k = (0, g.A)({ id: i.id, label: C.intl.string(C.t.F64hjn) });
            return (0, l.jsx)(c.A, {
                context: n,
                object: w.ZSU.CONTEXT_MENU,
                children: (0, l.jsxs)(u.W, {
                    "data-menu-migrated-auto": !0,
                    navId: "automod-rule-context",
                    onClose: s.Z_,
                    "aria-label": C.intl.string(C.t.uT36So),
                    onSelect: M,
                    children: [(0, l.jsxs)(a.rX, { children: [I, y && _] }), y && (0, l.jsx)(a.rX, { children: k })],
                }),
            });
        },
    },
);
