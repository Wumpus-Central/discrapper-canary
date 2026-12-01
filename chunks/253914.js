l.d(e, { default: () => M });
var n,
    i = l(477900),
    a = l(582128),
    r = l(613412),
    s = l(189213),
    u = l(772707),
    o = l(855986),
    c = l(345942),
    d = l(71393),
    f = l(674725),
    E = l(673383),
    g = l(291848),
    N = l(792996),
    m = (((n = {}).SUCCESS = "SUCCESS"), (n.PENDING = "PENDING"), (n.ERROR = "ERROR"), n);
function I(t, e) {
    if (t !== E.Ti.JOINED) return !1;
    switch (e) {
        case E.gc.NEW_MEMBER:
        case E.gc.ALREADY_MEMBER:
        case E.gc.PENDING_VERIFICATION:
            return !0;
        default:
            return !1;
    }
}
function S(t, e) {
    return null == t ? e : { text: N.intl.string(g.default.H1wMHV), action: t };
}
var C = l(575359),
    T = l(646514),
    A = l(628284),
    h = l(406810),
    R = l(695366),
    D = l(331322),
    O = l(834730),
    P = l(404778),
    p = l(409700);
function x(t) {
    let { status: e } = t;
    switch (e) {
        case m.SUCCESS:
            return (0, i.jsx)(A.CircleCheckIcon, {
                size: "refresh_sm",
                color: T.A.colors.ICON_FEEDBACK_POSITIVE,
                "aria-hidden": !0,
            });
        case m.PENDING:
            return (0, i.jsx)(h.ClockIcon, {
                size: "refresh_sm",
                color: T.A.colors.ICON_FEEDBACK_WARNING,
                "aria-hidden": !0,
            });
        case m.ERROR:
            return (0, i.jsx)(R.CircleErrorIcon, {
                size: "refresh_sm",
                color: T.A.colors.ICON_FEEDBACK_CRITICAL,
                "aria-hidden": !0,
            });
    }
}
function _(t) {
    let { rows: e } = t;
    return (0, i.jsx)("ul", {
        className: p.N,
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
                        (0, i.jsx)(x, { status: a }),
                        (0, i.jsxs)(D.B, {
                            gap: 16,
                            className: p.Q,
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
var j = l(380832);
function M(t) {
    let { code: e, result: l, transitionState: n, onClose: m } = t,
        T = (0, f.A)(e),
        {
            title: A,
            subtitle: h,
            rows: R,
            cta: D,
            isWaitingForGuild: O,
        } = (function (t, e, l) {
            let n = (0, f.A)(t),
                i = n?.guildId,
                r = (0, o.bG)([d.A], () => null != i && null != d.A.getGuild(i)),
                [s, u] = a.useState(!1),
                m = e?.guildJoinStatus ?? null,
                C = r && (null == m || m === E.gc.FAILED) ? E.gc.ALREADY_MEMBER : m,
                T = null != e && !r && !s && I(e.joinStatus, C);
            return (a.useEffect(() => {
                if (!T) return;
                let t = setTimeout(() => u(!0), 5e3);
                return () => clearTimeout(t);
            }, [T]),
            null == e)
                ? null
                : {
                      ...(function (t, e, l) {
                          let { joinStatus: n, failureReason: i, guildJoinStatus: a } = t,
                              { onClose: r, onGoToServer: s } = l;
                          if (n === E.Ti.JOINED) {
                              let t = { text: N.intl.string(N.t.i4jeWR), action: r };
                              return (function (t, e, l) {
                                  let { goToServerCta: n, doneCta: i } = l,
                                      { displayNoun: a, orgName: r, characterName: s } = e,
                                      u = {
                                          key: "organization",
                                          status: "SUCCESS",
                                          title: N.intl.formatToPlainString(g.default.qJafqt, {
                                              orgName: r,
                                              displayNoun: a,
                                          }),
                                          subtitle:
                                              null != s
                                                  ? N.intl.formatToPlainString(g.default.mvLVyz, { characterName: s })
                                                  : null,
                                      };
                                  return {
                                      title: N.intl.string(g.default.i3axsB),
                                      rows: [
                                          u,
                                          (function (t, e) {
                                              let { displayNoun: l, guildName: n } = e,
                                                  i = N.intl.formatToPlainString(g.default.YoJwLe, { guildName: n });
                                              switch (t) {
                                                  case E.gc.NEW_MEMBER:
                                                  case E.gc.ALREADY_MEMBER:
                                                      return {
                                                          key: "server",
                                                          status: "SUCCESS",
                                                          title: N.intl.formatToPlainString(g.default["Y2DU/l"], {
                                                              guildName: n,
                                                          }),
                                                          subtitle: N.intl.formatToPlainString(g.default["316Vsz"], {
                                                              displayNoun: l,
                                                          }),
                                                      };
                                                  case E.gc.PENDING_VERIFICATION:
                                                      return {
                                                          key: "server",
                                                          status: "PENDING",
                                                          title: i,
                                                          subtitle: N.intl.string(g.default.MgcCQT),
                                                      };
                                                  case E.gc.APPLICATION:
                                                      return {
                                                          key: "server",
                                                          status: "PENDING",
                                                          title: i,
                                                          subtitle: N.intl.string(g.default["mZ/VKS"]),
                                                      };
                                                  case E.gc.FAILED:
                                                  default:
                                                      return {
                                                          key: "server",
                                                          status: "ERROR",
                                                          title: N.intl.formatToPlainString(g.default["4XMetY"], {
                                                              guildName: n,
                                                          }),
                                                          subtitle: N.intl.formatToPlainString(g.default.FQoZBu, {
                                                              guildName: n,
                                                          }),
                                                      };
                                              }
                                          })(t, e),
                                      ],
                                      cta: I(E.Ti.JOINED, t) ? n : i,
                                  };
                              })(a, e, { goToServerCta: S(s, t), doneCta: t });
                          }
                          let { displayNoun: u, guildName: o, gameName: c } = e,
                              d = { text: N.intl.string(N.t.cpT0Cq), action: r },
                              f = S(s, d);
                          switch (i) {
                              case E.z1.ALREADY_JOINED:
                                  return {
                                      title: N.intl.formatToPlainString(g.default["1PMPYk"], { displayNoun: u }),
                                      subtitle: N.intl.formatToPlainString(
                                          null != s ? g.default.Y9O92D : g.default["6jk81f"],
                                          { displayNoun: u, guildName: o },
                                      ),
                                      cta: f,
                                  };
                              case E.z1.IN_ANOTHER_ORGANIZATION:
                                  return {
                                      title: N.intl.formatToPlainString(g.default.vSlR1j, { displayNoun: u }),
                                      subtitle: N.intl.formatToPlainString(g.default.kvDHqp, {
                                          displayNoun: u,
                                          gameName: c,
                                      }),
                                      cta: d,
                                  };
                              case E.z1.GUILD_FULL:
                                  return {
                                      title: N.intl.formatToPlainString(g.default["/7Gy4g"], { displayNoun: u }),
                                      subtitle: N.intl.string(g.default["8TGo9L"]),
                                      cta: d,
                                  };
                              case E.z1.OTHER:
                              default:
                                  return {
                                      title: N.intl.string(g.default.sXbaMb),
                                      subtitle: N.intl.formatToPlainString(g.default.OGYgMi, { displayNoun: u }),
                                      cta: d,
                                  };
                          }
                      })(
                          { ...e, guildJoinStatus: C },
                          {
                              displayNoun: n?.displayNoun ?? "other",
                              orgName: n?.organization.name ?? "",
                              guildName: n?.linkedGuild.name ?? "",
                              gameName: n?.application.name ?? "",
                              characterName: e.character?.name ?? null,
                          },
                          {
                              onClose: l,
                              onGoToServer:
                                  r || T
                                      ? function () {
                                            null != i && r && (l(), (0, c.u)(i));
                                        }
                                      : null,
                          },
                      ),
                      isWaitingForGuild: T,
                  };
        })(e, l, m);
    if (((0, C.A)({ invite: T, step: E.HU.OUTCOME, type: r.ImpressionTypes.MODAL }), null == T)) return null;
    let P = [{ text: D.text, variant: "primary", loading: O, onClick: D.action }];
    return l.joinStatus === E.Ti.JOINED
        ? (0, i.jsx)(u.k, {
              transitionState: n,
              onClose: m,
              title: A,
              graphic: { type: "image", src: j.A },
              actions: P,
              children: null != R ? (0, i.jsx)(_, { rows: R }) : null,
          })
        : (0, i.jsx)(s.a, { transitionState: n, onClose: m, title: A, subtitle: h, actions: P });
}
