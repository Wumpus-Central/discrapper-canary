var a = n(477900),
    t = n(582128),
    r = n(855986),
    i = n(866665),
    s = n(408278),
    u = n(663417),
    d = n(872142),
    c = n(85982),
    o = n(279293),
    h = n(575759),
    f = n(918723),
    m = n(625180),
    A = n(284468),
    p = n(731640),
    w = n(747653),
    x = n(759829),
    g = n(146587);
n.d(
    l,
    {},
    {
        default: function (e) {
            let { frameId: l, ...n } = e,
                j = (0, x.A)(l),
                k = j?.data?.iframeId,
                y = (0, r.yK)([w.A], () => w.A.getRecordsForFrame(l), [l]),
                [C, M] = t.useState(null),
                b = C;
            (null == k ? (b = null) : b?.iframeIds.includes(k) || (b = y.find((e) => e.iframeIds.includes(k)) ?? null),
                C !== b && M(b));
            let I = t.useMemo(() => (null == b ? null : (0, o.x)(b)), [b]),
                F = g.intl.string(g.t["omWG4/"]),
                R = null == I && null != j && ("loading" === j.state || null != (0, p.zN)(l));
            return (0, a.jsx)(f.ConjurePerfTraceModalView, {
                ...n,
                trace: I,
                headerAction: (0, a.jsx)(h.A, {
                    record: b,
                    children:
                        null != j
                            ? (0, a.jsx)(i.m, {
                                  text: F,
                                  ariaHidden: !0,
                                  children: (0, a.jsx)(s.K, {
                                      icon: u.RefreshIcon,
                                      size: "sm",
                                      variant: "icon-only",
                                      "aria-label": F,
                                      disabled: R,
                                      onClick: async function () {
                                          if (null == j) return;
                                          let { applicationId: e, surface: a } = j;
                                          (0, A.A)(l);
                                          try {
                                              await m.A.launchFrame({
                                                  applicationId: e,
                                                  surface: a,
                                                  showErrorModal: !1,
                                              });
                                          } catch (a) {
                                              await n.onClose();
                                              let { message: l } = await (0, d.f)(a, e);
                                              (0, c.A)(l);
                                          }
                                      },
                                  }),
                              })
                            : null,
                }),
                emptyMessage: g.intl.string(R ? g.t.BAP3M2 : g.t.R1td0S),
            });
        },
    },
);
