var e = c(477900),
    l = c(582128),
    a = c(477782),
    d = c(152367),
    t = c(523527),
    u = c(267102),
    r = c(474397),
    s = c(381991),
    o = c(490342),
    p = c(652215),
    A = c(215380),
    h = c(146587);
c.d(
    i,
    {},
    {
        A: function (n) {
            let { entryPoint: i, onSelect: c, wrapOpen: b, disabled: k, shouldFetch: M = !0, ...R } = n,
                g = (0, u.Us)(),
                j = (0, o.h)({ ...R, shouldFetch: M }),
                f = l.useCallback(() => {
                    if (null == j) return;
                    let n = () => {
                        (c?.(),
                            g === p.BRT.OVERLAY && (0, t.A)(void 0, !0),
                            (0, s.A)(j.id, i),
                            g !== p.BRT.APP && g !== p.BRT.OVERLAY && (0, r.A)(g, !0));
                    };
                    null != b ? b(n) : n();
                }, [g, i, c, j, b]);
            return null == j
                ? null
                : (0, e.jsx)(
                      a.Dr,
                      {
                          id: "conjure-edit",
                          icon: d.MagicWandIcon,
                          leadingAccessory: { type: "icon", icon: d.MagicWandIcon },
                          label: h.intl.string(A.default.jMMrDM),
                          action: f,
                          disabled: k,
                      },
                      "conjure-edit",
                  );
        },
    },
);
