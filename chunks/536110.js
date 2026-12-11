var n = i(477900),
    a = i(582128),
    s = i(284009),
    l = i.n(s),
    r = i(855986),
    o = i(234103),
    c = i(289873),
    d = i(315629),
    u = i(20742),
    m = i(534514),
    x = i(834730),
    h = i(696208),
    g = i(793574),
    A = i(688810),
    R = i(129230),
    p = i(427262),
    b = i(326084),
    f = i(851746),
    C = i(810852),
    S = i(652215),
    j = i(146587),
    E = i(214634),
    N = i(93712);
function _(t) {
    let { transitionState: e, onClose: i, recipient: s, onSendComplete: l, analyticsLocations: g } = t,
        A = (0, r.bG)([f.A], () => f.A.getReferralsRemaining()),
        [C, _] = a.useState(!1),
        [k, y] = a.useState(!1),
        w = a.useRef(!1),
        L = p.Ay.getName(s),
        M = j.intl.formatToPlainString(j.t.rdh1ou, { recipientName: L }),
        v = j.intl.string(j.t.NkgMIP);
    return null == A
        ? (0, n.jsx)(o.d, {
              transitionState: e,
              onClose: i,
              paddingSize: "lg",
              "aria-label": j.intl.string(j.t.c1wxcb),
              children: (0, n.jsx)("div", { className: E.dc, children: (0, n.jsx)(c.y, {}) }),
          })
        : (0, n.jsxs)(o.d, {
              transitionState: e,
              onClose: i,
              paddingSize: "lg",
              "aria-label": M,
              children: [
                  (0, n.jsxs)(d.h, {
                      color: "nitro-pink",
                      className: E.wx,
                      children: [
                          (0, n.jsx)("div", { className: E.b2, children: (0, n.jsx)(u.s_, { shouldColorMix: !0 }) }),
                          (0, n.jsx)("img", { className: E.c8, src: N.A, alt: "" }),
                          (0, n.jsx)(m.D, {
                              variant: "heading-xl/semibold",
                              color: "text-strong",
                              className: E.DD,
                              children: M,
                          }),
                          (0, n.jsx)(x.E, {
                              variant: "body-md/normal",
                              color: "text-subtle",
                              className: E.VA,
                              children: v,
                          }),
                      ],
                  }),
                  k
                      ? (0, n.jsx)(x.E, {
                            variant: "body-sm/normal",
                            color: "text-feedback-critical",
                            role: "alert",
                            children: j.intl.format(j.t.RO3T4B, { userName: L }),
                        })
                      : null,
                  (0, n.jsx)(h.H, {
                      actions: [
                          { variant: "secondary", text: j.intl.string(j.t["ETE/oC"]), onClick: i, disabled: C },
                          {
                              variant: "primary",
                              text: j.intl.string(j.t.dzQxHq),
                              onClick: async function () {
                                  if (w.current || null == A || A <= 0) return;
                                  ((w.current = !0),
                                      _(!0),
                                      y(!1),
                                      R.default.track(S.HAw.REFERRAL_PROGRAM_SHARE_CTA_CLICKED, { location_stack: g }));
                                  let t = (await (0, b.xm)([s.id])).get(s.id) ?? b.o.FAIL;
                                  ((w.current = !1), _(!1), t === b.o.FAIL ? y(!0) : l({ recipient: s, status: t }));
                              },
                              loading: C,
                              disabled: C || 0 === A,
                          },
                      ],
                      actionsFullWidth: !0,
                  }),
              ],
          });
}
i.d(
    e,
    {},
    {
        default: function (t) {
            let { transitionState: e, onClose: i, recipient: s, sourceAnalyticsLocation: r } = t,
                [o, c] = a.useState(1),
                [d, u] = a.useState(null),
                { analyticsLocations: m } = (0, A.Ay)([r, g.A.PREMIUM_MARKETING_REFERALL_PROGRAM_SHARE_MODAL]);
            switch (o) {
                case 1:
                    return (0, n.jsx)(_, {
                        transitionState: e,
                        onClose: i,
                        recipient: s,
                        analyticsLocations: m,
                        onSendComplete: (t) => {
                            (u(t), c(2));
                        },
                    });
                case 2:
                    return (
                        l()(null != d, "Trial creation result should be set before showing the confirmation step"),
                        (0, n.jsx)(C.TrialsSharedConfirmationModal, {
                            transitionState: e,
                            results: [d],
                            onClose: i,
                            isReminderConfirmation: !1,
                            showRecipientList: !1,
                            recipientName: p.Ay.getName(s),
                        })
                    );
                default:
                    return null;
            }
        },
    },
);
