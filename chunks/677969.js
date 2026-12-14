var l = e(477900),
    a = e(582128),
    i = e(855986),
    u = e(43990),
    s = e(880449),
    r = e(918723),
    d = e(625180),
    c = e(284468),
    o = e(967657),
    f = e(747653),
    h = e(759829),
    m = e(146587);
e.d(
    n,
    {},
    {
        default: function (t) {
            let { frameId: n, ...e } = t,
                p = (0, h.A)(n),
                A = p?.data?.iframeId,
                g = (0, i.yK)([f.A], () => f.A.getRecordsForFrame(n), [n]),
                [k, y] = a.useState(null),
                x = k;
            (null == A ? (x = null) : x?.iframeIds.includes(A) || (x = g.find((t) => t.iframeIds.includes(A)) ?? null),
                k !== x && y(x));
            let v = a.useMemo(() => (null == x ? null : (0, s.x)(x)), [x]),
                w = null != p && ("loading" === p.state || null != (0, o.zN)(n));
            return (0, l.jsx)(r.P, {
                ...e,
                trace: v,
                headerAction:
                    null != p
                        ? (0, l.jsx)(u.$, {
                              variant: "secondary",
                              text: m.intl.string(m.t["omWG4/"]),
                              onClick: async function () {
                                  if (null == p) return;
                                  let { applicationId: t, surface: e } = p;
                                  (0, c.A)(n);
                                  try {
                                      await d.A.launchFrame({ applicationId: t, surface: e });
                                  } catch {}
                              },
                          })
                        : void 0,
                emptyMessage: m.intl.string(w ? m.t.BAP3M2 : m.t.R1td0S),
            });
        },
    },
);
