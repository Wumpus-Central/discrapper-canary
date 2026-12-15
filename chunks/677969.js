var n = e(477900),
    a = e(582128),
    r = e(855986),
    i = e(43990),
    s = e(872142),
    u = e(85982),
    d = e(880449),
    o = e(918723),
    c = e(625180),
    f = e(284468),
    h = e(967657),
    m = e(747653),
    p = e(759829),
    A = e(146587);
e.d(
    l,
    {},
    {
        default: function (t) {
            let { frameId: l, ...e } = t,
                w = (0, p.A)(l),
                g = w?.data?.iframeId,
                k = (0, r.yK)([m.A], () => m.A.getRecordsForFrame(l), [l]),
                [y, x] = a.useState(null),
                C = y;
            (null == g ? (C = null) : C?.iframeIds.includes(g) || (C = k.find((t) => t.iframeIds.includes(g)) ?? null),
                y !== C && x(C));
            let M = a.useMemo(() => (null == C ? null : (0, d.x)(C)), [C]),
                b = null == M && null != w && ("loading" === w.state || null != (0, h.zN)(l));
            return (0, n.jsx)(o.P, {
                ...e,
                trace: M,
                headerAction:
                    null != w
                        ? (0, n.jsx)(i.$, {
                              variant: "secondary",
                              text: A.intl.string(A.t["omWG4/"]),
                              disabled: b,
                              onClick: async function () {
                                  if (null == w) return;
                                  let { applicationId: t, surface: n } = w;
                                  (0, f.A)(l);
                                  try {
                                      await c.A.launchFrame({ applicationId: t, surface: n, showErrorModal: !1 });
                                  } catch (n) {
                                      await e.onClose();
                                      let { message: l } = await (0, s.f)(n, t);
                                      (0, u.A)(l);
                                  }
                              },
                          })
                        : void 0,
                emptyMessage: A.intl.string(b ? A.t.BAP3M2 : A.t.R1td0S),
            });
        },
    },
);
