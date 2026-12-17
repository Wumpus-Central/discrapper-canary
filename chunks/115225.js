var a = e(477900),
    n = e(582128),
    s = e(404938),
    r = e(683071),
    l = e(964486),
    d = e(780964),
    u = e(766075),
    o = e(129230),
    c = e(427262),
    _ = e(470147),
    C = e(88001),
    I = e(652215),
    E = e(707328),
    g = e(146587);
e.d(
    i,
    {},
    {
        default: function (t) {
            let { subscriptionId: i, invitedUser: e, subscriptionGroupMemberId: p, onClose: f, ...m } = t,
                [P, S] = (0, n.useState)(!1),
                [k, A] = (0, n.useState)(!1),
                [N, T] = (0, n.useState)(!1);
            return ((0, l.Ay)(() => {
                o.default.track(I.HAw.PREMIUM_GROUP_CANCEL_INVITE_MODAL_VIEWED, {
                    subscription_id: i,
                    invited_user_id: e.id,
                });
            }),
            P)
                ? (0, a.jsx)(s.a, {
                      size: "md",
                      title: g.intl.string(E.default.grjTat),
                      subtitle: g.intl.string(E.default.VgTgGu),
                      actions: [
                          {
                              text: g.intl.string(E.default["+YO9kw"]),
                              variant: "secondary",
                              onClick: () => {
                                  ((0, u.openUserSettings)(d.WebUserSettings.SUBSCRIPTIONS_PANEL), f());
                              },
                          },
                      ],
                      onClose: f,
                      ...m,
                  })
                : (0, a.jsx)(s.a, {
                      size: "md",
                      title: g.intl.string(E.default.U439m2),
                      subtitle: g.intl.formatToPlainString(E.default["Sv6+Ox"], {
                          memberName: (0, c.$3)(e),
                          premiumGroupProductName: (0, C.DP)(),
                      }),
                      onClose: f,
                      actions: [
                          {
                              text: g.intl.string(E.default["2blqtw"]),
                              variant: "critical-primary",
                              onClick: async function () {
                                  (o.default.track(I.HAw.PREMIUM_GROUP_CANCEL_INVITE_CTA_CLICKED, {
                                      subscription_id: i,
                                      invited_user_id: e.id,
                                  }),
                                      T(!0));
                                  let t = await (0, _.kE)(i, e.id, p);
                                  (T(!1),
                                      t.ok
                                          ? f()
                                          : t.body?.code === C.Hy.BILLING_SUBSCRIPTION_GROUP_INVITE_ALREADY_ACCEPTED
                                            ? S(!0)
                                            : A(!0));
                              },
                              loading: N,
                          },
                      ],
                      ...m,
                      children:
                          k &&
                          (0, a.jsx)(r.w, { type: "critical", message: g.intl.string(g.t["rTU7/z"]), role: "alert" }),
                  });
        },
    },
);
