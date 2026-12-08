l.d(e, { default: () => b });
var n,
    i = l(477900),
    a = l(582128),
    r = l(613412),
    s = l(404938),
    u = l(617020),
    o = l(855986),
    c = l(112614),
    d = l(345942),
    f = l(71393),
    E = l(674725),
    g = l(673383),
    N = l(291848),
    m = l(792996),
    I = (((n = {}).SUCCESS = "SUCCESS"), (n.PENDING = "PENDING"), (n.ERROR = "ERROR"), n);
function S(t, e) {
    if (t !== g.Ti.JOINED) return !1;
    switch (e) {
        case g.gc.NEW_MEMBER:
        case g.gc.ALREADY_MEMBER:
        case g.gc.PENDING_VERIFICATION:
            return !0;
        default:
            return !1;
    }
}
function C(t, e) {
    return null == t ? e : { text: m.intl.string(N.default.H1wMHV), action: t };
}
var T = l(575359),
    A = l(646514),
    R = l(628284),
    h = l(406810),
    p = l(695366),
    D = l(331322),
    O = l(834730),
    P = l(404778),
    x = l(409700);
function _(t) {
    let { status: e } = t;
    switch (e) {
        case I.SUCCESS:
            return (0, i.jsx)(R.CircleCheckIcon, {
                size: "refresh_sm",
                color: A.A.colors.ICON_FEEDBACK_POSITIVE,
                "aria-hidden": !0,
            });
        case I.PENDING:
            return (0, i.jsx)(h.ClockIcon, {
                size: "refresh_sm",
                color: A.A.colors.ICON_FEEDBACK_WARNING,
                "aria-hidden": !0,
            });
        case I.ERROR:
            return (0, i.jsx)(p.CircleErrorIcon, {
                size: "refresh_sm",
                color: A.A.colors.ICON_FEEDBACK_CRITICAL,
                "aria-hidden": !0,
            });
    }
}
function j(t) {
    let { rows: e } = t;
    return (0, i.jsx)("ul", {
        className: x.N,
        children: e.map((t, l) => {
            let { key: n, status: a, title: r, subtitle: s } = t;
            return (0, i.jsxs)(
                D.B,
                {
                    as: "li",
                    direction: "horizontal",
                    align: "start",
                    gap: 16,
                    children: [
                        (0, i.jsx)(_, { status: a }),
                        (0, i.jsxs)(D.B, {
                            gap: 16,
                            className: x.Q,
                            children: [
                                (0, i.jsxs)(D.B, {
                                    gap: 4,
                                    children: [
                                        (0, i.jsx)(O.E, {
                                            tag: "div",
                                            variant: "heading-sm/semibold",
                                            color: "text-strong",
                                            children: r,
                                        }),
                                        null != s
                                            ? (0, i.jsx)(O.E, {
                                                  variant: "body-md/normal",
                                                  color: "text-default",
                                                  children: s,
                                              })
                                            : null,
                                    ],
                                }),
                                l < e.length - 1 ? (0, i.jsx)(P.c, {}) : null,
                            ],
                        }),
                    ],
                },
                n,
            );
        }),
    });
}
var M = l(380832);
function b(t) {
    let { code: e, result: l, transitionState: n, onClose: I } = t,
        A = (0, E.A)(e),
        {
            title: R,
            subtitle: h,
            rows: p,
            cta: D,
            isWaitingForGuild: O,
        } = (function (t, e, l) {
            let n = (0, E.A)(t),
                i = (0, c.A)(n?.application.id),
                r = n?.guildId,
                s = (0, o.bG)([f.A], () => null != r && null != f.A.getGuild(r)),
                [u, I] = a.useState(!1),
                T = e?.guildJoinStatus ?? null,
                A = s && (null == T || T === g.gc.FAILED) ? g.gc.ALREADY_MEMBER : T,
                R = null != e && !s && !u && S(e.joinStatus, A);
            return (a.useEffect(() => {
                if (!R) return;
                let t = setTimeout(() => I(!0), 5e3);
                return () => clearTimeout(t);
            }, [R]),
            null == e)
                ? null
                : {
                      ...(function (t, e, l) {
                          let { joinStatus: n, failureReason: i, guildJoinStatus: a } = t,
                              { onClose: r, onGoToServer: s } = l;
                          if (n === g.Ti.JOINED) {
                              let t = { text: m.intl.string(m.t.i4jeWR), action: r };
                              return (function (t, e, l) {
                                  let { goToServerCta: n, doneCta: i } = l,
                                      { displayNoun: a, orgName: r, characterName: s } = e,
                                      u = {
                                          key: "organization",
                                          status: "SUCCESS",
                                          title: m.intl.formatToPlainString(N.default.qJafqt, {
                                              orgName: r,
                                              displayNoun: a,
                                          }),
                                          subtitle:
                                              null != s
                                                  ? m.intl.formatToPlainString(N.default.mvLVyz, { characterName: s })
                                                  : null,
                                      };
                                  return {
                                      title: m.intl.string(N.default.i3axsB),
                                      rows: [
                                          u,
                                          (function (t, e) {
                                              let { displayNoun: l, guildName: n } = e,
                                                  i = m.intl.formatToPlainString(N.default.YoJwLe, { guildName: n });
                                              switch (t) {
                                                  case g.gc.NEW_MEMBER:
                                                  case g.gc.ALREADY_MEMBER:
                                                      return {
                                                          key: "server",
                                                          status: "SUCCESS",
                                                          title: m.intl.formatToPlainString(N.default["Y2DU/l"], {
                                                              guildName: n,
                                                          }),
                                                          subtitle: m.intl.formatToPlainString(N.default["316Vsz"], {
                                                              displayNoun: l,
                                                          }),
                                                      };
                                                  case g.gc.PENDING_VERIFICATION:
                                                      return {
                                                          key: "server",
                                                          status: "PENDING",
                                                          title: i,
                                                          subtitle: m.intl.string(N.default.MgcCQT),
                                                      };
                                                  case g.gc.APPLICATION:
                                                      return {
                                                          key: "server",
                                                          status: "PENDING",
                                                          title: i,
                                                          subtitle: m.intl.string(N.default["mZ/VKS"]),
                                                      };
                                                  case g.gc.FAILED:
                                                  default:
                                                      return {
                                                          key: "server",
                                                          status: "ERROR",
                                                          title: m.intl.formatToPlainString(N.default["4XMetY"], {
                                                              guildName: n,
                                                          }),
                                                          subtitle: m.intl.formatToPlainString(N.default.FQoZBu, {
                                                              guildName: n,
                                                          }),
                                                      };
                                              }
                                          })(t, e),
                                      ],
                                      cta: S(g.Ti.JOINED, t) ? n : i,
                                  };
                              })(a, e, { goToServerCta: C(s, t), doneCta: t });
                          }
                          let { displayNoun: u, guildName: o, gameName: c } = e,
                              d = { text: m.intl.string(m.t.cpT0Cq), action: r },
                              f = C(s, d);
                          switch (i) {
                              case g.z1.ALREADY_JOINED:
                                  return {
                                      title: m.intl.formatToPlainString(N.default["1PMPYk"], { displayNoun: u }),
                                      subtitle: m.intl.formatToPlainString(
                                          null != s ? N.default.Y9O92D : N.default["6jk81f"],
                                          { displayNoun: u, guildName: o },
                                      ),
                                      cta: f,
                                  };
                              case g.z1.IN_ANOTHER_ORGANIZATION:
                                  return {
                                      title: m.intl.formatToPlainString(N.default.vSlR1j, { displayNoun: u }),
                                      subtitle: m.intl.formatToPlainString(N.default.kvDHqp, {
                                          displayNoun: u,
                                          gameName: c,
                                      }),
                                      cta: d,
                                  };
                              case g.z1.GUILD_FULL:
                                  return {
                                      title: m.intl.formatToPlainString(N.default["/7Gy4g"], { displayNoun: u }),
                                      subtitle: m.intl.string(N.default["8TGo9L"]),
                                      cta: d,
                                  };
                              case g.z1.OTHER:
                              default:
                                  return {
                                      title: m.intl.string(N.default.sXbaMb),
                                      subtitle: m.intl.formatToPlainString(N.default.OGYgMi, { displayNoun: u }),
                                      cta: d,
                                  };
                          }
                      })(
                          { ...e, guildJoinStatus: A },
                          {
                              displayNoun: i.displayNoun,
                              orgName: n?.organization.name ?? "",
                              guildName: n?.linkedGuild.name ?? "",
                              gameName: n?.application.name ?? "",
                              characterName: e.character?.name ?? null,
                          },
                          {
                              onClose: l,
                              onGoToServer:
                                  s || R
                                      ? function () {
                                            null != r && s && (l(), (0, d.u)(r));
                                        }
                                      : null,
                          },
                      ),
                      isWaitingForGuild: R,
                  };
        })(e, l, I);
    if (((0, T.A)({ invite: A, step: g.HU.OUTCOME, type: r.ImpressionTypes.MODAL }), null == A)) return null;
    let P = [{ text: D.text, variant: "primary", loading: O, onClick: D.action }];
    return l.joinStatus === g.Ti.JOINED
        ? (0, i.jsx)(u.k, {
              transitionState: n,
              onClose: I,
              title: R,
              graphic: { type: "image", src: M.A },
              actions: P,
              children: null != p ? (0, i.jsx)(j, { rows: p }) : null,
          })
        : (0, i.jsx)(s.a, { transitionState: n, onClose: I, title: R, subtitle: h, actions: P });
}
