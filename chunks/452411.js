n.d(e, { A: () => ty });
var s = n(477900),
    i = n(43990),
    r = n(859799),
    o = n(608935),
    a = n(417404),
    l = n(662940),
    u = n(201805),
    c = n(79545),
    C = n(582128),
    d = n(412703),
    E = n(18437),
    A = n(590202),
    x = n(792620),
    I = n(814793),
    f = n(753386),
    T = n(947079),
    O = n(321538),
    L = n(577090),
    _ = n(146587);
function N(t, e) {
    return d.o.VIDEO.has(t) ? A.Cy.WATCH_VIDEO : (0, I.vA)(e) ? A.Cy.START_QUEST : A.Cy.ACCEPT_QUEST;
}
function S(t, e, n, s) {
    let { launchInGameActivity: i } = (0, r.zW)(t),
        o = (0, E.Ut)();
    return (0, x.Hi)(t)
        ? () => {
              (o({
                  questId: t.id,
                  questContent: e,
                  sourceQuestContent: n,
                  questContentCTA: A.Cy.OPEN_IN_PLATFORM_MODAL,
              }),
                  (0, O.Ne)({ quest: t, sourceQuestContent: n }));
          }
        : (0, x.K$)(t)
          ? () => {
                (0, O.Fy)(t);
            }
          : (0, x.IO)(t)
            ? () => {
                  (0, O.d5)({ quest: t, questContent: e, sourceQuestContent: n, sourceQuestContentCTA: s });
              }
            : (0, I.vA)(t)
              ? () => {
                    i();
                }
              : null;
}
let y = function (t) {
        let {
                quest: e,
                taskType: n,
                analyticsCtxQuestContent: o,
                analyticsCtxSourceQuestContent: a,
                size: u,
                surface: d,
                isQuestAccessSuspended: E = !1,
            } = t,
            A = (0, r.fc)(e),
            y = S(e, o, a, N(n, e)),
            g = (0, c.b2)(d),
            m = g ? (0, O.Q_)(e).icon : (0, O.Oz)(e),
            { badge: D } = C.useContext(T.f),
            R = g
                ? (0, l.C0)(e)
                : (function (t, e, n) {
                      let s = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
                      if ((0, x.Hi)(e)) return _.intl.string(_.t.bnuYkB);
                      if ((0, x.K$)(e)) return _.intl.string(_.t["/cXIc6"]);
                      if ((0, x.IO)(e)) return (0, f.WM)(n, s);
                      if ((0, I.vA)(e))
                          return (0, x.Ov)(e)
                              ? _.intl.string(_.t.CkUzLd)
                              : (0, x.vl)(e)
                                ? e.config.features.includes(L.Li.CLOUD_GAMING_ACTIVITY)
                                    ? _.intl.string(_.t["+qoymD"])
                                    : _.intl.string(_.t.E4kW5O)
                                : _.intl.string(_.t.l7E81v);
                      return _.intl.string(_.t["9KoPyB"]);
                  })(n, e, A, D.duration);
        return null == y
            ? (0, s.jsx)(i.$, { size: u, variant: "secondary", disabled: !0, text: R, fullWidth: !0 })
            : (0, s.jsx)(i.$, {
                  size: u,
                  variant: (0, c.wX)(d),
                  onClick: E ? O.FS : y,
                  text: R,
                  icon: m,
                  fullWidth: !0,
                  "aria-disabled": E || void 0,
              });
    },
    g = function (t) {
        let {
                quest: e,
                taskType: n,
                analyticsCtxQuestContent: r,
                analyticsCtxSourceQuestContent: o,
                analyticsCtxQuestContentPosition: C,
                analyticsCtxQuestContentRowIndex: d,
                size: E,
                surface: A,
            } = t,
            x = (0, c.b2)(A),
            I = (0, a.r7)(e.config) ? _.intl.string(_.t.bAGFz3) : _.intl.string(_.t.vTgCWx),
            f = (0, u.ix)({
                quest: e,
                questContent: r,
                questContentPosition: C,
                questContentRowIndex: d,
                sourceQuestContent: o,
            }),
            T = (0, l.vj)(e),
            O = S(e, r, o, N(n, e));
        return (0, s.jsx)(i.$, { variant: (0, c.wX)(A), fullWidth: !0, size: E, onClick: x ? O : f, text: x ? T : I });
    };
var m = n(855986),
    D = n(122760),
    R = n(630037);
let P = function (t) {
    let {
            quest: e,
            analyticsCtxQuestContent: n,
            analyticsCtxSourceQuestContent: r,
            analyticsCtxQuestContentPosition: o,
            analyticsCtxQuestContentRowIndex: a,
            size: l,
            surface: u,
            isQuestAccessSuspended: C = !1,
        } = t,
        d = e.id,
        { isClaiming: E } = (0, m.cf)(
            [D.A],
            () => ({ isClaiming: D.A.isClaimingReward(d) || D.A.isFetchingRewardCode(d) }),
            [d],
        ),
        A = null != u && (0, c.P0)(u),
        x = (0, R.D)({
            quest: e,
            questContent: n,
            sourceQuestContent: r,
            questContentPosition: o,
            questContentRowIndex: a,
            shouldRedirectToQuestHome: A,
        });
    return (0, s.jsx)(i.$, {
        variant: (0, c.wX)(u),
        fullWidth: !0,
        size: l,
        loading: E,
        onClick: C ? O.FS : x,
        text: _.intl.string(_.t.cfY4PE),
        "aria-disabled": C || void 0,
    });
};
var Q = n(323889),
    h = n(141628),
    v = n(509434),
    U = n(438457),
    p = n(144779),
    M = n(506988),
    j = n(971649),
    b = n(651892),
    w = n(574112),
    q = n(73142),
    k = n(284846);
function W(t) {
    let {
            quest: e,
            analyticsCtxQuestContent: n,
            analyticsCtxSourceQuestContent: o,
            analyticsCtxQuestContentPosition: a,
            analyticsCtxQuestContentRowIndex: l,
            size: u,
            isQuestAccessSuspended: c = !1,
        } = t,
        d = (0, j.wW)(),
        [E, x] = C.useState(!1),
        { startingConsoleQuest: I, startConsoleQuest: f } = (0, r.Wj)({
            questId: e.id,
            beforeRequest: () => {
                (x(!0),
                    (0, U.r)({
                        type: p.F.CLICK_INTERNAL,
                        adCreativeType: Q.p.QUEST,
                        adCreativeId: e.id,
                        questContentCTA: A.Cy.DEFIBRILLATOR,
                        surfaceId: n,
                        sourceQuestContent: o,
                        impressionId: d(),
                        questContentPosition: a,
                        questContentRowIndex: l,
                    }));
            },
            afterRequest: () => {
                x(!1);
            },
        }),
        T = c ? O.FS : f;
    return (0, s.jsx)(i.$, {
        variant: "secondary",
        size: u,
        onClick: T,
        disabled: I,
        "aria-disabled": c || void 0,
        loading: E,
        fullWidth: !0,
        text: _.intl.string(_.t.nPThNb),
    });
}
var X = n(935399),
    z = n(847374),
    F = n(265872),
    B = n(165862),
    V = n(477782),
    K = n(834730),
    H = n(820081),
    Y = n(663417),
    G = n(900797),
    $ = n(178540),
    J = n(988436),
    Z = n(614972),
    tt = n(646514),
    te = n(200192),
    tn = n(653766),
    ts = n(928264),
    ti = n(802516),
    tr = n(22363),
    to = n(143133),
    ta = n(403362),
    tl = n(652215),
    tu = n(290782);
function tc(t) {
    let {
            quest: e,
            supportedQuestConsoles: n,
            surface: o,
            size: a,
            analyticsCtxQuestContent: l,
            analyticsCtxSourceQuestContent: u,
            analyticsCtxQuestContentPosition: d,
            analyticsCtxQuestContentRowIndex: E,
            isQuestAccessSuspended: x = !1,
        } = t,
        { xboxAccounts: I, playstationAccounts: f } = (0, r.Du)(),
        T = C.useMemo(() => {
            let t = new Set();
            return (I.length > 0 && t.add(tl.fg2.XBOX), f.length > 0 && t.add(tl.fg2.PLAYSTATION), t);
        }, [I.length, f.length]),
        N = C.useContext(Z.q),
        [S, y] = (0, r.tZ)(e.id),
        [g, m] = C.useState(null),
        [D, R] = C.useState(N?.getAutoOpen() ?? !1),
        [P, Q] = C.useState(null),
        h = C.useRef(null),
        U = (0, j.go)(),
        p = (0, $.O)((t) => t.errorHintsByQuestId.get(e.id));
    (0, X.u5)(() => {
        (N?.setAutoOpen(!1), D && N?.onMenuOpen());
    });
    let M = C.useCallback(
            (t) => {
                if (S === L.fO.CONSOLE && g === t && T.has(t))
                    return p?.some((t) => (0, w.$J)(t) === g) ? "error" : "connected";
            },
            [S, g, p, T],
        ),
        b = C.useCallback(
            (t) => {
                if (t === L.fO.DESKTOP) {
                    (m(null),
                        y(L.fO.DESKTOP),
                        (0, w.pu)(e, {
                            content: l,
                            position: d,
                            ctaContent: A.Cy.OPEN_GAME_LINK,
                            impressionId: U,
                            sourceQuestContent: u,
                        }));
                    return;
                }
                (T.has(t) ||
                    (0, w.Ps)(
                        { quest: e },
                        {
                            content: l,
                            ctaContent: A.Cy.CONNECT_CONSOLE,
                            position: d,
                            rowIndex: E,
                            impressionId: U,
                            sourceQuestContent: u,
                        },
                        t,
                    ),
                    m(t),
                    y(L.fO.CONSOLE));
            },
            [T, y, e, l, d, E, u, U],
        ),
        q = C.useCallback(
            (t) => (t === L.fO.DESKTOP ? S === L.fO.DESKTOP : S === L.fO.CONSOLE && g === t && T.has(t)),
            [S, g, T],
        ),
        k = [
            ...n.map((t) => ({
                value: t,
                get label() {
                    return T.has(t)
                        ? _.intl.formatToPlainString(_.t.LEgD7t, {
                              platform: _.intl.string(t === tl.fg2.XBOX ? _.t.CoT7ML : _.t.fFl4jo),
                          })
                        : _.intl.formatToPlainString(_.t.XWSHTb, {
                              platform: _.intl.string(t === tl.fg2.XBOX ? _.t.CoT7ML : _.t.ikuLkv),
                          });
                },
            })),
            {
                value: L.fO.DESKTOP,
                get label() {
                    return _.intl.formatToPlainString(_.t.LEgD7t, { platform: _.intl.string(_.t.g6Dr44) });
                },
            },
        ],
        W = {
            buttonRef: h,
            size: a,
            fullWidth: !0,
            variant: (0, c.wX)(o, "primary"),
            text: _.intl.string(_.t.U7cCLU),
            iconPosition: "end",
        };
    return x
        ? (0, s.jsx)(i.$, { ...W, icon: z.ChevronSmallDownIcon, onClick: O.FS, "aria-disabled": !0 })
        : (0, s.jsx)(F.Y, {
              targetElementRef: h,
              position: "bottom",
              shouldShow: D,
              onRequestOpen: () => {
                  (N?.onMenuOpen(), R(!0));
              },
              onRequestClose: () => {
                  (N?.onMenuClose(), R(!1), Q(null));
              },
              renderPopout: (t) => {
                  let { closePopout: n } = t;
                  return (0, s.jsx)("div", {
                      style: { minWidth: h.current?.offsetWidth },
                      onMouseLeave: () => Q(null),
                      children: (0, s.jsxs)(B.W, {
                          "data-menu-migrated": !0,
                          navId: `play-quest-platform-select-${e.id}`,
                          "aria-label": _.intl.string(_.t["TWSB/5"]),
                          onClose: n,
                          onSelect: void 0,
                          children: [
                              (0, s.jsx)(V.rX, {
                                  children: k.map((t) => {
                                      let e = q(t.value),
                                          n = t.value === L.fO.DESKTOP && P === t.value,
                                          i = (function (t, e) {
                                              if ("connected" === e)
                                                  return {
                                                      icon: te.ConnectionFineIcon,
                                                      color: tt.A.colors.ICON_FEEDBACK_POSITIVE.css,
                                                  };
                                              if ("error" === e)
                                                  return {
                                                      icon: tn.ConnectionUnknownIcon,
                                                      color: tt.A.colors.ICON_FEEDBACK_CRITICAL.css,
                                                  };
                                              switch (t) {
                                                  case L.fO.DESKTOP:
                                                      return { icon: ts.BrowserLinkIcon, color: "currentColor" };
                                                  case tl.fg2.XBOX:
                                                      return { icon: ti.XboxNeutralIcon, color: "currentColor" };
                                                  case tl.fg2.PLAYSTATION:
                                                      return { icon: tr.PlaystationNeutralIcon, color: "currentColor" };
                                                  default:
                                                      return (0, ta.xb)(t);
                                              }
                                          })(t.value, M(t.value)),
                                          r = (function (t) {
                                              switch (t) {
                                                  case L.fO.DESKTOP:
                                                      return _.intl.string(
                                                          (0, to.dU)(_.t["QXc01+"], tu.default["gqnb+V"]),
                                                      );
                                                  case tl.fg2.XBOX:
                                                      return _.intl.string(_.t.CoT7ML);
                                                  case tl.fg2.PLAYSTATION:
                                                      return _.intl.string(_.t.fFl4jo);
                                                  default:
                                                      return (0, ta.xb)(t);
                                              }
                                          })(t.value);
                                      return (0, s.jsx)(
                                          V.Dr,
                                          {
                                              id: r,
                                              void_label: (0, s.jsx)(K.E, {
                                                  variant: "body-md/normal",
                                                  children: t.label,
                                              }),
                                              action: () => b(t.value),
                                              onFocus: () => Q(t.value),
                                              leadingAccessory: { type: "icon", icon: i.icon, color: i.color },
                                              trailingIndicator: n
                                                  ? {
                                                        type: "icon",
                                                        icon: v.LinkExternalSmallIcon,
                                                        size: "refresh_sm",
                                                        color: "currentColor",
                                                    }
                                                  : e
                                                    ? {
                                                          type: "icon",
                                                          icon: H.CheckmarkSmallBoldIcon,
                                                          size: "refresh_sm",
                                                          color: "currentColor",
                                                      }
                                                    : void 0,
                                          },
                                          r,
                                      );
                                  }),
                              }),
                              S === L.fO.CONSOLE &&
                                  null != g &&
                                  T.has(g) &&
                                  (0, s.jsx)(V.rX, {
                                      children: (0, s.jsx)(V.Dr, {
                                          id: "play-quest-platform-select-check-connection",
                                          void_label: (0, s.jsx)(K.E, {
                                              variant: "body-md/normal",
                                              children: _.intl.string(_.t.cdd1iy),
                                          }),
                                          onFocus: () => Q(null),
                                          action: () => {
                                              (0, J.i)({ quest: e, sourceQuestContent: u, refreshOnOpen: !0 });
                                          },
                                          leadingAccessory: {
                                              type: "icon",
                                              icon: Y.RefreshIcon,
                                              color: "currentColor",
                                          },
                                      }),
                                  }),
                          ],
                      }),
                  });
              },
              children: (t) => (0, s.jsx)(i.$, { ...W, ...t, icon: D ? G.ChevronSmallUpIcon : z.ChevronSmallDownIcon }),
          });
}
function tC(t) {
    let {
            quest: e,
            surface: n,
            analyticsCtxQuestContent: o,
            analyticsCtxSourceQuestContent: a,
            analyticsCtxQuestContentPosition: l,
            analyticsCtxQuestContentRowIndex: u,
            size: C,
            isQuestAccessSuspended: d,
        } = t,
        E = (0, r.RR)({ quest: e }),
        x = (0, j.wW)(),
        I = (0, r.Vn)(e),
        f = (0, r.fc)(e),
        [T, L, N] = (0, r.Qo)(e, f);
    return I || T === M.X0.DESKTOP
        ? (0, s.jsx)(i.$, {
              variant: "secondary",
              size: C,
              disabled: !0,
              text: _.intl.string(_.t["9KoPyB"]),
              fullWidth: !0,
          })
        : E && n === c.V3.QUEST_HOME_TILE_FOOTER
          ? (0, s.jsx)(i.$, {
                size: C,
                variant: "secondary",
                onClick: () => {
                    d
                        ? (0, O.FS)()
                        : (0, w.se)(
                              { quest: e },
                              {
                                  content: o,
                                  ctaContent: A.Cy.CONNECT_CONSOLE,
                                  position: l,
                                  rowIndex: u,
                                  impressionId: x(),
                                  sourceQuestContent: a,
                              },
                          );
                },
                text: _.intl.string(_.t.Cfye4v),
                fullWidth: !0,
                "aria-disabled": d || void 0,
            })
          : (0, s.jsx)(W, {
                quest: e,
                analyticsCtxQuestContent: o,
                analyticsCtxSourceQuestContent: a,
                analyticsCtxQuestContentPosition: l,
                analyticsCtxQuestContentRowIndex: u,
                size: C,
                isQuestAccessSuspended: d,
            });
}
function td(t) {
    let {
            quest: e,
            surface: n,
            analyticsCtxQuestContent: r,
            analyticsCtxSourceQuestContent: o,
            analyticsCtxQuestContentPosition: a,
            analyticsCtxQuestContentRowIndex: l,
            size: u,
            isQuestAccessSuspended: C,
        } = t,
        { hasAlreadyLinked: d } = (0, k.U)(e),
        E = (0, j.wW)();
    if (!0 === d)
        return n === c.V3.QUEST_BAR_FOOTER
            ? (0, s.jsx)(i.$, {
                  size: u,
                  fullWidth: !0,
                  variant: "secondary",
                  text: (0, b.wr)(e),
                  onClick: () => {
                      C
                          ? (0, O.FS)()
                          : (0, w.pu)(e, {
                                content: r,
                                ctaContent: A.Cy.OPEN_GAME_LINK,
                                position: a,
                                impressionId: E(),
                                sourceQuestContent: o,
                            });
                  },
                  "aria-disabled": C || void 0,
              })
            : (0, s.jsx)(i.$, {
                  size: u,
                  fullWidth: !0,
                  variant: (0, c.wX)(n),
                  text: _.intl.string(_.t.SHZo2x),
                  onClick: () => {
                      C ? (0, O.FS)() : (0, O._x)({ quest: e, sourceQuestContent: o });
                  },
                  "aria-disabled": C || void 0,
              });
    let x = (0, c.b2)(n);
    return (0, s.jsx)(i.$, {
        size: u,
        fullWidth: !0,
        variant: (0, c.wX)(n),
        icon: x ? void 0 : h.ExperimentalGameControllerLinkIcon,
        text: x ? _.intl.string(_.t.SHZo2x) : _.intl.string(_.t.sbdnpw),
        "aria-disabled": C || void 0,
        onClick: () => {
            C
                ? (0, O.FS)()
                : ((0, U.r)({
                      type: p.F.CLICK_INTERNAL,
                      adCreativeType: Q.p.QUEST,
                      adCreativeId: e.id,
                      questContentCTA: A.Cy.OPEN_ACCOUNT_LINK_MODAL,
                      surfaceId: r,
                      sourceQuestContent: o,
                      impressionId: E(),
                      questContentPosition: a,
                      questContentRowIndex: l,
                  }),
                  (0, O._x)({ quest: e, sourceQuestContent: o }));
        },
    });
}
function tE(t) {
    let { quest: e, analyticsCtxSourceQuestContent: n, size: o, parentContainerRef: a, isQuestAccessSuspended: l } = t,
        { applications: u } = (0, r.fc)(e),
        c = { variant: "secondary", fullWidth: !0, size: o, text: _.intl.string(_.t["93PTEs"]) };
    return l
        ? (0, s.jsx)(i.$, { ...c, onClick: O.FS, "aria-disabled": !0 })
        : (0, s.jsx)(q.A, {
              quest: e,
              sourceQuestContent: n,
              applications: u ?? [],
              targetElementRef: a,
              children: (t) => (0, s.jsx)(i.$, { ...c, ...t }),
          });
}
function tA(t) {
    let {
            quest: e,
            surface: n,
            size: r,
            analyticsCtxQuestContent: o,
            analyticsCtxSourceQuestContent: a,
            analyticsCtxQuestContentPosition: l,
            analyticsCtxQuestContentRowIndex: u,
            isQuestAccessSuspended: C,
        } = t,
        d = (0, w.bg)(e),
        E = (0, j.wW)();
    return 0 === d.length
        ? (0, s.jsx)(i.$, {
              size: r,
              fullWidth: !0,
              variant: (0, c.wX)(n, "primary"),
              text: _.intl.string(_.t.U7cCLU),
              icon: v.LinkExternalSmallIcon,
              iconPosition: "end",
              onClick: () => {
                  C
                      ? (0, O.FS)()
                      : (0, w.pu)(e, {
                            content: o,
                            ctaContent: A.Cy.OPEN_GAME_LINK,
                            position: l,
                            impressionId: E(),
                            sourceQuestContent: a,
                        });
              },
              "aria-disabled": C || void 0,
          })
        : (0, s.jsx)(tc, {
              quest: e,
              supportedQuestConsoles: d,
              surface: n,
              size: r,
              analyticsCtxQuestContent: o,
              analyticsCtxSourceQuestContent: a,
              analyticsCtxQuestContentPosition: l,
              analyticsCtxQuestContentRowIndex: u,
              isQuestAccessSuspended: C,
          });
}
let tx = function (t) {
        let {
                quest: e,
                surface: n,
                analyticsCtxQuestContent: r,
                analyticsCtxSourceQuestContent: o,
                analyticsCtxQuestContentPosition: a,
                analyticsCtxQuestContentRowIndex: l,
                size: u,
                isQuestAccessSuspended: d = !1,
            } = t,
            E = C.useRef(null);
        return (0, x.I6)(e)
            ? (0, s.jsx)(td, {
                  quest: e,
                  surface: n,
                  analyticsCtxQuestContent: r,
                  analyticsCtxSourceQuestContent: o,
                  analyticsCtxQuestContentPosition: a,
                  analyticsCtxQuestContentRowIndex: l,
                  size: u,
                  isQuestAccessSuspended: d,
              })
            : (0, x.g5)(e) && n === c.V3.QUEST_HOME_TILE_FOOTER
              ? (0, s.jsx)(tC, {
                    quest: e,
                    surface: n,
                    size: u,
                    analyticsCtxQuestContent: r,
                    analyticsCtxSourceQuestContent: o,
                    analyticsCtxQuestContentPosition: a,
                    analyticsCtxQuestContentRowIndex: l,
                    isQuestAccessSuspended: d,
                })
              : (0, I.ui)(e) && n === c.V3.QUEST_BAR_FOOTER
                ? (0, s.jsx)("div", {
                      ref: E,
                      children: (0, s.jsx)(tE, {
                          quest: e,
                          analyticsCtxSourceQuestContent: o,
                          size: u,
                          parentContainerRef: E,
                          isQuestAccessSuspended: d,
                      }),
                  })
                : (0, c.b2)(n)
                  ? (0, s.jsx)(tA, {
                        quest: e,
                        surface: n,
                        size: u,
                        analyticsCtxQuestContent: r,
                        analyticsCtxSourceQuestContent: o,
                        analyticsCtxQuestContentPosition: a,
                        analyticsCtxQuestContentRowIndex: l,
                        isQuestAccessSuspended: d,
                    })
                  : (0, s.jsx)(i.$, {
                        size: u,
                        variant: "secondary",
                        disabled: !0,
                        text: _.intl.string(_.t["9KoPyB"]),
                        fullWidth: !0,
                    });
    },
    tI = function (t) {
        let {
            quest: e,
            taskType: n,
            surface: i,
            analyticsCtxQuestContent: r,
            analyticsCtxSourceQuestContent: o,
            analyticsCtxQuestContentPosition: a,
            analyticsCtxQuestContentRowIndex: l,
            size: u,
            isQuestAccessSuspended: c = !1,
        } = t;
        return (0, x.GL)(e)
            ? (0, s.jsx)(tx, {
                  quest: e,
                  surface: i,
                  size: u,
                  analyticsCtxQuestContent: r,
                  analyticsCtxSourceQuestContent: o,
                  analyticsCtxQuestContentPosition: a,
                  analyticsCtxQuestContentRowIndex: l,
                  isQuestAccessSuspended: c,
              })
            : (0, s.jsx)(y, {
                  quest: e,
                  taskType: n,
                  size: u,
                  surface: i,
                  analyticsCtxQuestContent: r,
                  analyticsCtxSourceQuestContent: o,
                  isQuestAccessSuspended: c,
              });
    },
    tf = function (t) {
        let { quest: e, size: n } = t,
            o = (0, r.S5)(e.config.expiresAt, { month: "numeric", day: "numeric" });
        return (0, s.jsx)(i.$, {
            variant: "secondary",
            disabled: !0,
            fullWidth: !0,
            size: n,
            text: _.intl.format(_.t["6p8BZx"], { expiryDate: o }),
        });
    },
    tT = function (t) {
        let {
            quest: e,
            taskType: n,
            analyticsCtxQuestContent: i,
            analyticsCtxSourceQuestContent: r,
            analyticsCtxQuestContentPosition: o,
            analyticsCtxQuestContentRowIndex: a,
            size: l,
            surface: u,
        } = t;
        return u === c.V3.QUEST_HOME_TILE_FOOTER
            ? (0, s.jsx)(g, {
                  quest: e,
                  taskType: n,
                  size: l,
                  surface: u,
                  analyticsCtxQuestContent: i,
                  analyticsCtxSourceQuestContent: r,
                  analyticsCtxQuestContentPosition: o,
                  analyticsCtxQuestContentRowIndex: a,
              })
            : (0, s.jsx)(tf, { quest: e, size: l });
    },
    tO = function (t) {
        let {
            quest: e,
            taskType: n,
            surface: r,
            analyticsCtxQuestContent: o,
            analyticsCtxSourceQuestContent: a,
            analyticsCtxQuestContentPosition: l,
            analyticsCtxQuestContentRowIndex: u,
            size: C,
            isQuestAccessSuspended: d = !1,
        } = t;
        return ((0, x.t)({ quest: e }) || (0, x.g5)(e)) && r === c.V3.QUEST_BAR_FOOTER && (0, I.ui)(e)
            ? (0, s.jsx)(i.$, {
                  size: C,
                  variant: "secondary",
                  disabled: !0,
                  text: _.intl.string(_.t["9KoPyB"]),
                  fullWidth: !0,
              })
            : (0, s.jsx)(tI, {
                  quest: e,
                  taskType: n,
                  surface: r,
                  analyticsCtxQuestContent: o,
                  analyticsCtxSourceQuestContent: a,
                  analyticsCtxQuestContentPosition: l,
                  analyticsCtxQuestContentRowIndex: u,
                  size: C,
                  isQuestAccessSuspended: d,
              });
    };
var tL = n(449010);
function t_(t) {
    switch (t) {
        case d.n.ACHIEVEMENT_IN_ACTIVITY:
        case d.n.PLAY_ACTIVITY:
        case d.n.WATCH_VIDEO:
            return A.Cy.START_QUEST;
        default:
            return A.Cy.ACCEPT_QUEST;
    }
}
function tN(t, e) {
    return (0, c.b2)(e) && !(0, x.K$)(t) && !(0, x.I6)(t) && (0, w.bg)(t).length > 0;
}
let tS = function (t) {
        var e, n;
        let {
                quest: o,
                taskType: a,
                size: u = "sm",
                surface: I,
                preClickCallback: N,
                isQuestAccessSuspended: S = !1,
                analyticsCtxQuestContent: y,
                analyticsCtxSourceQuestContent: g,
                analyticsCtxQuestContentPosition: R,
                analyticsCtxQuestContentRowIndex: P,
            } = t,
            Q = {
                questContent: y,
                questContentCTA: t_(a),
                sourceQuestContent: g,
                questContentPosition: R,
                questContentRowIndex: P,
            },
            h = o.id,
            v = (0, c.b2)(I),
            { isEnrolling: U } = (0, m.cf)([D.A], () => ({ isEnrolling: D.A.isEnrolling(h) }), [h]),
            { icon: p, iconPosition: M } = v ? (0, O.Q_)(o) : { icon: (0, O.Oz)(o) },
            b = (0, E.Ut)(),
            q = (function (t, e, n, s) {
                let { questContent: i, sourceQuestContent: o, questContentPosition: a } = n,
                    { launchInGameActivity: l } = (0, r.zW)(e),
                    u = (0, j.wW)(),
                    C = (0, c.b2)(s);
                if ((0, x.K$)(e))
                    return () => {
                        (0, O.Fy)(e);
                    };
                if (tN(e, s)) return null;
                switch (t) {
                    case d.n.ACHIEVEMENT_IN_ACTIVITY:
                    case d.n.PLAY_ACTIVITY:
                        return () => {
                            l();
                        };
                    case d.n.ACHIEVEMENT_IN_PLATFORM:
                        return () => (0, O.Ne)({ quest: e, sourceQuestContent: o });
                    case d.n.ACHIEVEMENT_IN_GAME:
                        return C
                            ? () => {
                                  (0, O._x)({ quest: e, sourceQuestContent: o });
                              }
                            : null;
                    case d.n.PLAY_ON_DESKTOP:
                        return C && (0, x.no)(e)
                            ? () => {
                                  (0, w.pu)(e, {
                                      content: i,
                                      position: a,
                                      ctaContent: A.Cy.OPEN_GAME_LINK,
                                      impressionId: u(),
                                      sourceQuestContent: o,
                                  });
                              }
                            : null;
                    case d.n.PLAY_ON_XBOX:
                    case d.n.PLAY_ON_PLAYSTATION:
                    default:
                        return null;
                }
            })(a, o, Q, I),
            { badge: k } = C.useContext(T.f),
            W = v
                ? (0, l.C0)(o)
                : (function (t, e) {
                      let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                          { features: s } = e.config;
                      switch (t) {
                          case d.n.ACHIEVEMENT_IN_PLATFORM:
                              return _.intl.string(_.t.bnuYkB);
                          case d.n.WATCH_VIDEO:
                          case d.n.WATCH_VIDEO_ON_MOBILE:
                              return (0, f.WM)((0, x.Yh)(e), n && !(0, x.K$)(e));
                          case d.n.ACHIEVEMENT_IN_ACTIVITY:
                              return _.intl.string(_.t.CkUzLd);
                          case d.n.PLAY_ACTIVITY:
                              if (s.includes(L.Li.CLOUD_GAMING_ACTIVITY)) return _.intl.string(_.t["+qoymD"]);
                              return _.intl.string(_.t.E4kW5O);
                          default:
                              return _.intl.string(_.t.kUQLMJ);
                      }
                  })(a, o, k.duration),
            X = C.useContext(Z.q),
            z =
                ((e = q ?? void 0),
                (n = tN(o, I) ? X?.setAutoOpen : void 0),
                a === d.n.WATCH_VIDEO
                    ? async () => {
                          await (0, O.e0)(o, {
                              questContent: Q.questContent,
                              questContentCTA: Q.questContentCTA,
                              sourceQuestContent: Q.sourceQuestContent,
                              sourceQuestContentCTA: t_(a),
                              questContentPosition: Q.questContentPosition,
                              questContentRowIndex: Q.questContentRowIndex,
                          });
                      }
                    : async () => {
                          n?.(!0);
                          let t = await (0, tL.Oy)(o.id, {
                              questContent: Q.questContent,
                              questContentCTA: Q.questContentCTA,
                              sourceQuestContent: Q.sourceQuestContent,
                              questContentPosition: Q.questContentPosition,
                              questContentRowIndex: Q.questContentRowIndex,
                          });
                          t.type === tL.WM.SUCCESS ? e?.() : t.type === tL.WM.UNKNOWN_ERROR && n?.(!1);
                      });
        return (0, s.jsx)(i.$, {
            size: u,
            loading: U,
            variant: (0, c.wX)(I, "primary"),
            onClick: () => {
                if (S) {
                    (b({
                        questId: h,
                        questContent: y,
                        questContentCTA: A.Cy.QUEST_ACCESS_SUSPENDED,
                        questContentPosition: R,
                        questContentRowIndex: P,
                        sourceQuestContent: g,
                    }),
                        (0, O.FS)());
                    return;
                }
                (N?.(), z());
            },
            text: W,
            icon: p,
            iconPosition: M,
            fullWidth: !0,
            "aria-disabled": S || void 0,
        });
    },
    ty = function (t) {
        let {
                quest: e,
                surface: n,
                preClickCallback: a,
                analyticsCtxQuestContent: l,
                analyticsCtxSourceQuestContent: u,
                analyticsCtxQuestContentPosition: C,
                analyticsCtxQuestContentRowIndex: d,
                size: E = "md",
            } = t,
            A = (0, c.Pd)(e),
            x = (0, r.Hv)();
        if (0 === Object.keys(e.config.taskConfigV2.tasks).length)
            return (0, s.jsx)(i.$, { variant: "primary", fullWidth: !0, size: "sm", text: _.intl.string(_.t.P84bAD) });
        let I = (0, c.cc)(e),
            f = (function () {
                switch (A) {
                    case c.UA.UNENROLLED:
                        return (0, s.jsx)(tS, {
                            quest: e,
                            taskType: I,
                            size: E,
                            surface: n,
                            preClickCallback: a,
                            isQuestAccessSuspended: x,
                            analyticsCtxQuestContent: l,
                            analyticsCtxSourceQuestContent: u,
                            analyticsCtxQuestContentPosition: C,
                            analyticsCtxQuestContentRowIndex: d,
                        });
                    case c.UA.ENROLLED:
                        return (0, s.jsx)(tI, {
                            quest: e,
                            taskType: I,
                            size: E,
                            isQuestAccessSuspended: x,
                            analyticsCtxQuestContent: l,
                            analyticsCtxSourceQuestContent: u,
                            analyticsCtxQuestContentPosition: C,
                            analyticsCtxQuestContentRowIndex: d,
                            surface: n,
                        });
                    case c.UA.INCOMPLETE:
                        return (0, s.jsx)(tO, {
                            quest: e,
                            taskType: I,
                            size: E,
                            isQuestAccessSuspended: x,
                            analyticsCtxQuestContent: l,
                            analyticsCtxSourceQuestContent: u,
                            analyticsCtxQuestContentPosition: C,
                            analyticsCtxQuestContentRowIndex: d,
                            surface: n,
                        });
                    case c.UA.EXPIRED_CLAIMABLE:
                    case c.UA.COMPLETED:
                        return (0, s.jsx)(P, {
                            quest: e,
                            size: E,
                            surface: n,
                            isQuestAccessSuspended: x,
                            analyticsCtxQuestContent: l,
                            analyticsCtxSourceQuestContent: u,
                            analyticsCtxQuestContentPosition: C,
                            analyticsCtxQuestContentRowIndex: d,
                        });
                    case c.UA.EXPIRED_CLAIMED:
                        return (0, s.jsx)(tT, {
                            quest: e,
                            taskType: I,
                            size: E,
                            surface: n,
                            analyticsCtxQuestContent: l,
                            analyticsCtxSourceQuestContent: u,
                            analyticsCtxQuestContentPosition: C,
                            analyticsCtxQuestContentRowIndex: d,
                        });
                    case c.UA.CLAIMED:
                        return (0, s.jsx)(g, {
                            quest: e,
                            taskType: I,
                            size: E,
                            surface: n,
                            analyticsCtxQuestContent: l,
                            analyticsCtxSourceQuestContent: u,
                            analyticsCtxQuestContentPosition: C,
                            analyticsCtxQuestContentRowIndex: d,
                        });
                    case c.UA.EXPIRED:
                        return (0, s.jsx)(tf, { quest: e, size: E });
                    default:
                        return (0, s.jsx)(i.$, {
                            variant: "primary",
                            fullWidth: !0,
                            size: E,
                            text: _.intl.string(_.t.P84bAD),
                        });
                }
            })();
        return x && A !== c.UA.CLAIMED && A !== c.UA.EXPIRED && A !== c.UA.EXPIRED_CLAIMED
            ? (0, s.jsx)(o.A, { children: f })
            : f;
    };
