var t = l(477900),
    a = l(582128),
    r = l(855986),
    i = l(866665),
    s = l(408278),
    u = l(663417),
    d = l(872142),
    o = l(85982),
    c = l(880449),
    h = l(575759),
    f = l(918723),
    m = l(625180),
    A = l(284468),
    p = l(731640),
    w = l(747653),
    x = l(759829),
    M = l(146587);
l.d(
    n,
    {},
    {
        default: function (e) {
            let { frameId: n, ...l } = e,
                g = (0, x.A)(n),
                j = g?.data?.iframeId,
                k = (0, r.yK)([w.A], () => w.A.getRecordsForFrame(n), [n]),
                [y, C] = a.useState(null),
                b = y;
            (null == j ? (b = null) : b?.iframeIds.includes(j) || (b = k.find((e) => e.iframeIds.includes(j)) ?? null),
                y !== b && C(b));
            let I = a.useMemo(() => (null == b ? null : (0, c.x)(b)), [b]),
                F = M.intl.string(M.t["omWG4/"]),
                K = null == I && null != g && ("loading" === g.state || null != (0, p.zN)(n));
            return (0, t.jsx)(f.ConjurePerfTraceModalView, {
                ...l,
                trace: I,
                headerAction: (0, t.jsx)(h.A, {
                    record: b,
                    children:
                        null != g
                            ? (0, t.jsx)(i.m, {
                                  text: F,
                                  ariaHidden: !0,
                                  children: (0, t.jsx)(s.K, {
                                      icon: u.RefreshIcon,
                                      size: "sm",
                                      variant: "icon-only",
                                      "aria-label": F,
                                      disabled: K,
                                      onClick: async function () {
                                          if (null == g) return;
                                          let { applicationId: e, surface: t } = g;
                                          (0, A.A)(n);
                                          try {
                                              await m.A.launchFrame({
                                                  applicationId: e,
                                                  surface: t,
                                                  showErrorModal: !1,
                                              });
                                          } catch (t) {
                                              await l.onClose();
                                              let { message: n } = await (0, d.f)(t, e);
                                              (0, o.A)(n);
                                          }
                                      },
                                  }),
                              })
                            : null,
                }),
                emptyMessage: M.intl.string(K ? M.t.BAP3M2 : M.t.R1td0S),
            });
        },
    },
);
