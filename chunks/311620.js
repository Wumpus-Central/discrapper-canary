var i = n(477900),
    r = n(582128),
    a = n(331322),
    s = n(683071),
    l = n(243586);
n.d(
    t,
    {},
    {
        A: function () {
            let e = r.useSyncExternalStore(l.oW, l._9);
            return 0 === e.length
                ? null
                : (0, i.jsx)(a.B, {
                      gap: 8,
                      children: e.map((e) => {
                          let { scope: t, message: n, retryable: r } = e;
                          return (0, i.jsx)(
                              s.w,
                              {
                                  type: "critical",
                                  role: "alert",
                                  message: n,
                                  action: {
                                      text: r ? "Retry" : "Reload",
                                      onClick: () =>
                                          (async function (e, t) {
                                              try {
                                                  t ? await (0, l.tx)(e) : window.location.reload();
                                              } catch (t) {
                                                  (0, l.vt)(
                                                      e,
                                                      `Cap could not retry: ${t instanceof Error ? t.message : "Storage unavailable"}.`,
                                                  );
                                              }
                                          })(t, r),
                                  },
                              },
                              t,
                          );
                      }),
                  });
        },
    },
);
