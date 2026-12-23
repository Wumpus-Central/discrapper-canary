l.d(e, { default: () => G });
var n,
    i = l(477900),
    a = l(582128),
    r = l(404598),
    s = l(404938),
    u = l(617020),
    o = l(855986),
    c = l(4901),
    d = l(112614),
    f = l(546614),
    E = l(345942),
    g = l(71393),
    N = l(674725),
    I = l(673383),
    S = l(953891),
    m = l(146587),
    A = (((n = {}).SUCCESS = "SUCCESS"), (n.PENDING = "PENDING"), (n.ERROR = "ERROR"), n);
function C(t, e) {
    if (t !== I.Ti.JOINED) return !1;
    switch (e) {
        case I.gc.NEW_MEMBER:
        case I.gc.ALREADY_MEMBER:
        case I.gc.PENDING_VERIFICATION:
            return !0;
        default:
            return !1;
    }
}
function T(t, e) {
    return null == t ? e : { text: m.intl.string(S.default.H1wMHV), action: t };
}
var R = l(575359),
    h = l(646514),
    p = l(628284),
    D = l(406810),
    O = l(695366),
    P = l(331322),
    x = l(834730),
    _ = l(404778),
    j = l(409700);
function b(t) {
    let { status: e } = t;
    switch (e) {
        case A.SUCCESS:
            return (0, i.jsx)(p.CircleCheckIcon, {
                size: "refresh_sm",
                color: h.A.colors.ICON_FEEDBACK_POSITIVE,
                "aria-hidden": !0,
            });
        case A.PENDING:
            return (0, i.jsx)(D.ClockIcon, {
                size: "refresh_sm",
                color: h.A.colors.ICON_FEEDBACK_WARNING,
                "aria-hidden": !0,
            });
        case A.ERROR:
            return (0, i.jsx)(O.CircleErrorIcon, {
                size: "refresh_sm",
                color: h.A.colors.ICON_FEEDBACK_CRITICAL,
                "aria-hidden": !0,
            });
    }
}
function M(t) {
    let { rows: e } = t;
    return (0, i.jsx)("ul", {
        className: j.N,
        children: e.map((t, l) => {
            let { key: n, status: a, title: r, subtitle: s } = t;
            return (0, i.jsxs)(
                P.B,
                {
                    as: "li",
                    direction: "horizontal",
                    align: "start",
                    gap: 16,
                    children: [
                        (0, i.jsx)(b, { status: a }),
                        (0, i.jsxs)(P.B, {
                            gap: 16,
                            className: j.Q,
                            children: [
                                (0, i.jsxs)(P.B, {
                                    gap: 4,
                                    children: [
                                        (0, i.jsx)(x.E, {
                                            tag: "div",
                                            variant: "heading-sm/semibold",
                                            color: "text-strong",
                                            children: r,
                                        }),
                                        null != s
                                            ? (0, i.jsx)(x.E, {
                                                  variant: "body-md/normal",
                                                  color: "text-subtle",
                                                  children: s,
                                              })
                                            : null,
                                    ],
                                }),
                                l < e.length - 1 ? (0, i.jsx)(_.c, {}) : null,
                            ],
                        }),
                    ],
                },
                n,
            );
        }),
    });
}
var k = l(380832);
function G(t) {
    let { code: e, result: l, transitionState: n, onClose: A } = t,
        h = (0, N.A)(e),
        {
            title: p,
            subtitle: D,
            rows: O,
            cta: P,
            isWaitingForGuild: x,
        } = (function (t, e, l) {
            let n = (0, N.A)(t),
                i = (0, d.A)(n?.application.id),
                r = (0, f.A)(n?.application.id),
                s = n?.guildId,
                u = (0, o.bG)([g.A], () => null != s && null != g.A.getGuild(s)),
                [A, R] = a.useState(!1),
                h = e?.guildJoinStatus ?? null,
                p = u && (null == h || h === I.gc.FAILED) ? I.gc.ALREADY_MEMBER : h,
                D = null != e && !u && !A && C(e.joinStatus, p);
            return (a.useEffect(() => {
                if (!D) return;
                let t = setTimeout(() => R(!0), 5e3);
                return () => clearTimeout(t);
            }, [D]),
            null == e)
                ? null
                : {
                      ...(function (t, e, l) {
                          let { joinStatus: n, failureReason: i, guildJoinStatus: a } = t,
                              { onClose: r, onGoToServer: s } = l;
                          if (n === I.Ti.JOINED) {
                              let t = { text: m.intl.string(m.t.i4jeWR), action: r };
                              return (function (t, e, l) {
                                  let { goToServerCta: n, doneCta: i } = l,
                                      { displayNoun: a, orgName: r, characterName: s } = e,
                                      u = {
                                          key: "organization",
                                          status: "SUCCESS",
                                          title: m.intl.formatToPlainString(S.default.qJafqt, {
                                              orgName: r,
                                              displayNoun: a,
                                          }),
                                          subtitle:
                                              null != s
                                                  ? m.intl.formatToPlainString(S.default.mvLVyz, { characterName: s })
                                                  : null,
                                      };
                                  return {
                                      title: m.intl.string(S.default.i3axsB),
                                      rows: [
                                          u,
                                          (function (t, e) {
                                              let { displayNoun: l, guildName: n } = e,
                                                  i = m.intl.formatToPlainString(S.default.YoJwLe, { guildName: n });
                                              switch (t) {
                                                  case I.gc.NEW_MEMBER:
                                                  case I.gc.ALREADY_MEMBER:
                                                      return {
                                                          key: "server",
                                                          status: "SUCCESS",
                                                          title: m.intl.formatToPlainString(S.default["Y2DU/l"], {
                                                              guildName: n,
                                                          }),
                                                          subtitle: m.intl.formatToPlainString(S.default["316Vsz"], {
                                                              displayNoun: l,
                                                          }),
                                                      };
                                                  case I.gc.PENDING_VERIFICATION:
                                                      return {
                                                          key: "server",
                                                          status: "PENDING",
                                                          title: i,
                                                          subtitle: m.intl.string(S.default.MgcCQT),
                                                      };
                                                  case I.gc.APPLICATION:
                                                      return {
                                                          key: "server",
                                                          status: "PENDING",
                                                          title: i,
                                                          subtitle: m.intl.string(S.default["mZ/VKS"]),
                                                      };
                                                  case I.gc.FAILED:
                                                  default:
                                                      return {
                                                          key: "server",
                                                          status: "ERROR",
                                                          title: m.intl.formatToPlainString(S.default["4XMetY"], {
                                                              guildName: n,
                                                          }),
                                                          subtitle: m.intl.formatToPlainString(S.default.FQoZBu, {
                                                              guildName: n,
                                                          }),
                                                      };
                                              }
                                          })(t, e),
                                      ],
                                      cta: C(I.Ti.JOINED, t) ? n : i,
                                  };
                              })(a, e, { goToServerCta: T(s, t), doneCta: t });
                          }
                          let { displayNoun: u, guildName: o, gameName: c } = e,
                              d = { text: m.intl.string(m.t.cpT0Cq), action: r },
                              f = T(s, d);
                          switch (i) {
                              case I.z1.ALREADY_JOINED:
                                  return {
                                      title: m.intl.formatToPlainString(S.default["1PMPYk"], { displayNoun: u }),
                                      subtitle: m.intl.formatToPlainString(
                                          null != s ? S.default.Y9O92D : S.default["6jk81f"],
                                          { displayNoun: u, guildName: o },
                                      ),
                                      cta: f,
                                  };
                              case I.z1.IN_ANOTHER_ORGANIZATION:
                                  return {
                                      title: m.intl.formatToPlainString(S.default.vSlR1j, { displayNoun: u }),
                                      subtitle: m.intl.formatToPlainString(S.default.kvDHqp, {
                                          displayNoun: u,
                                          gameName: c,
                                      }),
                                      cta: d,
                                  };
                              case I.z1.GUILD_FULL:
                                  return {
                                      title: m.intl.formatToPlainString(S.default["/7Gy4g"], { displayNoun: u }),
                                      subtitle: m.intl.string(S.default["8TGo9L"]),
                                      cta: d,
                                  };
                              case I.z1.OTHER:
                              default:
                                  return {
                                      title: m.intl.string(S.default.sXbaMb),
                                      subtitle: m.intl.formatToPlainString(S.default.OGYgMi, { displayNoun: u }),
                                      cta: d,
                                  };
                          }
                      })(
                          { ...e, guildJoinStatus: p },
                          {
                              displayNoun: i.displayNoun,
                              orgName: n?.organization.name ?? "",
                              guildName: n?.linkedGuild.name ?? "",
                              gameName: null != n ? (0, c.z)(n.application, r) : "",
                              characterName: e.character?.name ?? null,
                          },
                          {
                              onClose: l,
                              onGoToServer:
                                  u || D
                                      ? function () {
                                            null != s && u && (l(), (0, E.u)(s));
                                        }
                                      : null,
                          },
                      ),
                      isWaitingForGuild: D,
                  };
        })(e, l, A);
    if (((0, R.A)({ invite: h, step: I.HU.OUTCOME, type: r.ImpressionTypes.MODAL, result: l }), null == h)) return null;
    let _ = [{ text: P.text, variant: "primary", loading: x, onClick: P.action }];
    return l.joinStatus === I.Ti.JOINED
        ? (0, i.jsx)(u.k, {
              transitionState: n,
              onClose: A,
              title: p,
              graphic: { type: "image", src: k.A },
              actions: _,
              children: null != O ? (0, i.jsx)(M, { rows: O }) : null,
          })
        : (0, i.jsx)(s.a, { transitionState: n, onClose: A, title: p, subtitle: D, actions: _ });
}
