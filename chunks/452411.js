n.d(e, { A: () => tg });
var s = n(477900),
    i = n(43990),
    o = n(859799),
    r = n(608935),
    a = n(417404),
    l = n(662940),
    u = n(201805),
    c = n(79545),
    C = n(582128),
    d = n(412703),
    E = n(590202),
    A = n(792620),
    x = n(814793),
    I = n(753386),
    f = n(947079),
    T = n(321538),
    O = n(577090),
    L = n(792996);
function S(t, e) {
    return d.o.VIDEO.has(t) ? E.Cy.WATCH_VIDEO : (0, x.vA)(e) ? E.Cy.START_QUEST : E.Cy.ACCEPT_QUEST;
}
function _(t, e, n, s) {
    let { launchInGameActivity: i } = (0, o.zW)(t);
    return (0, A.K$)(t)
        ? () => {
              (0, T.Fy)(t);
          }
        : (0, A.IO)(t)
          ? () => {
                (0, T.d5)({ quest: t, questContent: e, sourceQuestContent: n, sourceQuestContentCTA: s });
            }
          : (0, x.vA)(t)
            ? () => {
                  i();
              }
            : null;
}
let y = function (t) {
        let {
                quest: e,
                taskType: n,
                analyticsCtxQuestContent: r,
                analyticsCtxSourceQuestContent: a,
                size: u,
                surface: d,
                isQuestAccessSuspended: E = !1,
            } = t,
            y = (0, o.fc)(e),
            N = _(e, r, a, S(n, e)),
            g = (0, c.b2)(d),
            m = g ? (0, T.Q_)(e).icon : (0, T.Oz)(e),
            { badge: D } = C.useContext(f.f),
            R = g
                ? (0, l.C0)(e)
                : (function (t, e, n) {
                      let s = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
                      if ((0, A.K$)(e)) return L.intl.string(L.t["/cXIc6"]);
                      if ((0, A.IO)(e)) return (0, I.WM)(n, s);
                      if ((0, x.vA)(e))
                          return (0, A.Ov)(e)
                              ? L.intl.string(L.t.CkUzLd)
                              : (0, A.vl)(e)
                                ? e.config.features.includes(O.Li.CLOUD_GAMING_ACTIVITY)
                                    ? L.intl.string(L.t["+qoymD"])
                                    : L.intl.string(L.t.E4kW5O)
                                : L.intl.string(L.t.l7E81v);
                      return L.intl.string(L.t["9KoPyB"]);
                  })(n, e, y, D.duration);
        return null == N
            ? (0, s.jsx)(i.$, { size: u, variant: "secondary", disabled: !0, text: R, fullWidth: !0 })
            : (0, s.jsx)(i.$, {
                  size: u,
                  variant: (0, c.wX)(d),
                  onClick: E ? T.FS : N,
                  text: R,
                  icon: m,
                  fullWidth: !0,
                  "aria-disabled": E || void 0,
              });
    },
    N = function (t) {
        let {
                quest: e,
                taskType: n,
                analyticsCtxQuestContent: o,
                analyticsCtxSourceQuestContent: r,
                analyticsCtxQuestContentPosition: C,
                analyticsCtxQuestContentRowIndex: d,
                size: E,
                surface: A,
            } = t,
            x = (0, c.b2)(A),
            I = (0, a.r7)(e.config) ? L.intl.string(L.t.bAGFz3) : L.intl.string(L.t.vTgCWx),
            f = (0, u.ix)({
                quest: e,
                questContent: o,
                questContentPosition: C,
                questContentRowIndex: d,
                sourceQuestContent: r,
            }),
            T = (0, l.vj)(e),
            O = _(e, o, r, S(n, e));
        return (0, s.jsx)(i.$, { variant: (0, c.wX)(A), fullWidth: !0, size: E, onClick: x ? O : f, text: x ? T : I });
    };
var g = n(855986),
    m = n(122760),
    D = n(630037);
let R = function (t) {
    let {
            quest: e,
            analyticsCtxQuestContent: n,
            analyticsCtxSourceQuestContent: o,
            analyticsCtxQuestContentPosition: r,
            analyticsCtxQuestContentRowIndex: a,
            size: l,
            surface: u,
            isQuestAccessSuspended: C = !1,
        } = t,
        d = e.id,
        { isClaiming: E } = (0, g.cf)(
            [m.A],
            () => ({ isClaiming: m.A.isClaimingReward(d) || m.A.isFetchingRewardCode(d) }),
            [d],
        ),
        A = null != u && (0, c.P0)(u),
        x = (0, D.D)({
            quest: e,
            questContent: n,
            sourceQuestContent: o,
            questContentPosition: r,
            questContentRowIndex: a,
            shouldRedirectToQuestHome: A,
        });
    return (0, s.jsx)(i.$, {
        variant: (0, c.wX)(u),
        fullWidth: !0,
        size: l,
        loading: E,
        onClick: C ? T.FS : x,
        text: L.intl.string(L.t.cfY4PE),
        "aria-disabled": C || void 0,
    });
};
var Q = n(323889),
    P = n(141628),
    h = n(509434),
    v = n(438457),
    p = n(144779),
    U = n(506988),
    j = n(971649),
    M = n(651892),
    b = n(574112),
    w = n(73142),
    q = n(284846),
    W = n(862482),
    k = n(663417),
    X = n(775602),
    z = n(248489);
function F(t) {
    let {
            quest: e,
            analyticsCtxQuestContent: n,
            analyticsCtxSourceQuestContent: r,
            analyticsCtxQuestContentPosition: a,
            analyticsCtxQuestContentRowIndex: l,
            animateRefreshIcon: c = !0,
            isQuestAccessSuspended: d = !1,
        } = t,
        A = (0, j.wW)(),
        x = (0, g.bG)([X.Ay], () => X.Ay.useReducedMotion),
        I = (0, u.Xf)({ useReducedMotion: x }),
        [f, O] = C.useState(!1),
        { startingConsoleQuest: S, startConsoleQuest: _ } = (0, o.Wj)({
            questId: e.id,
            beforeRequest: () => {
                (c ? I.startAnimation() : O(!0),
                    (0, v.r)({
                        type: p.F.CLICK_INTERNAL,
                        adCreativeType: Q.p.QUEST,
                        adCreativeId: e.id,
                        questContentCTA: E.Cy.DEFIBRILLATOR,
                        surfaceId: n,
                        sourceQuestContent: r,
                        impressionId: A(),
                        questContentPosition: a,
                        questContentRowIndex: l,
                    }));
            },
            afterRequest: () => {
                c ? I.stopAnimation() : O(!1);
            },
        }),
        y = d ? T.FS : _;
    return c
        ? (0, s.jsx)(W.$n, {
              "data-migration-pending": !0,
              color: W.XD.PRIMARY,
              onClick: y,
              disabled: S,
              "aria-disabled": d || void 0,
              className: z.x,
              children: (0, s.jsxs)("div", { className: z.t, children: [I?.render(), L.intl.string(L.t.nPThNb)] }),
          })
        : (0, s.jsx)(i.$, {
              variant: "secondary",
              onClick: y,
              disabled: S,
              "aria-disabled": d || void 0,
              loading: f,
              fullWidth: !0,
              text: L.intl.string(L.t.cdd1iy),
              icon: k.RefreshIcon,
              iconPosition: "start",
          });
}
var B = n(935399),
    K = n(847374),
    V = n(265872),
    Y = n(165862),
    H = n(477782),
    G = n(834730),
    $ = n(820081),
    J = n(900797),
    Z = n(178540),
    tt = n(988436),
    te = n(614972),
    tn = n(646514),
    ts = n(200192),
    ti = n(653766),
    to = n(928264),
    tr = n(802516),
    ta = n(22363),
    tl = n(403362),
    tu = n(652215);
function tc(t) {
    let {
            quest: e,
            supportedQuestConsoles: n,
            surface: r,
            size: a,
            analyticsCtxQuestContent: l,
            analyticsCtxSourceQuestContent: u,
            analyticsCtxQuestContentPosition: d,
            analyticsCtxQuestContentRowIndex: A,
            isQuestAccessSuspended: x = !1,
        } = t,
        { xboxAccounts: I, playstationAccounts: f } = (0, o.Du)(),
        S = C.useMemo(() => {
            let t = new Set();
            return (I.length > 0 && t.add(tu.fg2.XBOX), f.length > 0 && t.add(tu.fg2.PLAYSTATION), t);
        }, [I.length, f.length]),
        _ = C.useContext(te.q),
        [y, N] = (0, o.tZ)(e.id),
        [g, m] = C.useState(null),
        [D, R] = C.useState(_?.getAutoOpen() ?? !1),
        [Q, P] = C.useState(null),
        v = C.useRef(null),
        p = (0, j.go)(),
        U = (0, Z.O)((t) => t.errorHintsByQuestId.get(e.id));
    (0, B.u5)(() => {
        (_?.setAutoOpen(!1), D && _?.onMenuOpen());
    });
    let M = C.useCallback(
            (t) => {
                if (y === O.fO.CONSOLE && g === t && S.has(t))
                    return U?.some((t) => (0, b.$J)(t) === g) ? "error" : "connected";
            },
            [y, g, U, S],
        ),
        w = C.useCallback(
            (t) => {
                if (t === O.fO.DESKTOP) {
                    (m(null),
                        N(O.fO.DESKTOP),
                        (0, b.pu)(e, {
                            content: l,
                            position: d,
                            ctaContent: E.Cy.OPEN_GAME_LINK,
                            impressionId: p,
                            sourceQuestContent: u,
                        }));
                    return;
                }
                (S.has(t) ||
                    (0, b.Ps)(
                        { quest: e },
                        {
                            content: l,
                            ctaContent: E.Cy.CONNECT_CONSOLE,
                            position: d,
                            rowIndex: A,
                            impressionId: p,
                            sourceQuestContent: u,
                        },
                        t,
                    ),
                    m(t),
                    N(O.fO.CONSOLE));
            },
            [S, N, e, l, d, A, u, p],
        ),
        q = C.useCallback(
            (t) => (t === O.fO.DESKTOP ? y === O.fO.DESKTOP : y === O.fO.CONSOLE && g === t && S.has(t)),
            [y, g, S],
        ),
        W = [
            ...n.map((t) => ({
                value: t,
                get label() {
                    return S.has(t)
                        ? L.intl.formatToPlainString(L.t.LEgD7t, {
                              platform: L.intl.string(t === tu.fg2.XBOX ? L.t.CoT7ML : L.t.fFl4jo),
                          })
                        : L.intl.formatToPlainString(L.t.XWSHTb, {
                              platform: L.intl.string(t === tu.fg2.XBOX ? L.t.CoT7ML : L.t.ikuLkv),
                          });
                },
            })),
            {
                value: O.fO.DESKTOP,
                get label() {
                    return L.intl.formatToPlainString(L.t.LEgD7t, { platform: L.intl.string(L.t.g6Dr44) });
                },
            },
        ],
        X = {
            buttonRef: v,
            size: a,
            fullWidth: !0,
            variant: (0, c.wX)(r, "primary"),
            text: L.intl.string(L.t.U7cCLU),
            iconPosition: "end",
        };
    return x
        ? (0, s.jsx)(i.$, { ...X, icon: K.ChevronSmallDownIcon, onClick: T.FS, "aria-disabled": !0 })
        : (0, s.jsx)(V.Y, {
              targetElementRef: v,
              position: "bottom",
              shouldShow: D,
              onRequestOpen: () => {
                  (_?.onMenuOpen(), R(!0));
              },
              onRequestClose: () => {
                  (_?.onMenuClose(), R(!1), P(null));
              },
              renderPopout: (t) => {
                  let { closePopout: n } = t;
                  return (0, s.jsx)("div", {
                      style: { minWidth: v.current?.offsetWidth },
                      onMouseLeave: () => P(null),
                      children: (0, s.jsxs)(Y.W, {
                          "data-menu-migrated": !0,
                          navId: `play-quest-platform-select-${e.id}`,
                          "aria-label": L.intl.string(L.t["TWSB/5"]),
                          onClose: n,
                          onSelect: void 0,
                          children: [
                              (0, s.jsx)(H.rX, {
                                  children: W.map((t) => {
                                      let e = q(t.value),
                                          n = t.value === O.fO.DESKTOP && Q === t.value,
                                          i = (function (t, e) {
                                              if ("connected" === e)
                                                  return {
                                                      icon: ts.ConnectionFineIcon,
                                                      color: tn.A.colors.ICON_FEEDBACK_POSITIVE.css,
                                                  };
                                              if ("error" === e)
                                                  return {
                                                      icon: ti.ConnectionUnknownIcon,
                                                      color: tn.A.colors.ICON_FEEDBACK_CRITICAL.css,
                                                  };
                                              switch (t) {
                                                  case O.fO.DESKTOP:
                                                      return { icon: to.BrowserLinkIcon, color: "currentColor" };
                                                  case tu.fg2.XBOX:
                                                      return { icon: tr.XboxNeutralIcon, color: "currentColor" };
                                                  case tu.fg2.PLAYSTATION:
                                                      return { icon: ta.PlaystationNeutralIcon, color: "currentColor" };
                                                  default:
                                                      return (0, tl.xb)(t);
                                              }
                                          })(t.value, M(t.value)),
                                          o = (function (t) {
                                              switch (t) {
                                                  case O.fO.DESKTOP:
                                                      return L.intl.string(L.t["QXc01+"]);
                                                  case tu.fg2.XBOX:
                                                      return L.intl.string(L.t.CoT7ML);
                                                  case tu.fg2.PLAYSTATION:
                                                      return L.intl.string(L.t.fFl4jo);
                                                  default:
                                                      return (0, tl.xb)(t);
                                              }
                                          })(t.value);
                                      return (0, s.jsx)(
                                          H.Dr,
                                          {
                                              id: o,
                                              void_label: (0, s.jsx)(G.E, {
                                                  variant: "body-md/normal",
                                                  children: t.label,
                                              }),
                                              action: () => w(t.value),
                                              onFocus: () => P(t.value),
                                              leadingAccessory: { type: "icon", icon: i.icon, color: i.color },
                                              trailingIndicator: n
                                                  ? {
                                                        type: "icon",
                                                        icon: h.LinkExternalSmallIcon,
                                                        size: "refresh_sm",
                                                        color: "currentColor",
                                                    }
                                                  : e
                                                    ? {
                                                          type: "icon",
                                                          icon: $.CheckmarkSmallBoldIcon,
                                                          size: "refresh_sm",
                                                          color: "currentColor",
                                                      }
                                                    : void 0,
                                          },
                                          o,
                                      );
                                  }),
                              }),
                              y === O.fO.CONSOLE &&
                                  null != g &&
                                  S.has(g) &&
                                  (0, s.jsx)(H.rX, {
                                      children: (0, s.jsx)(H.Dr, {
                                          id: "play-quest-platform-select-check-connection",
                                          void_label: (0, s.jsx)(G.E, {
                                              variant: "body-md/normal",
                                              children: L.intl.string(L.t.cdd1iy),
                                          }),
                                          onFocus: () => P(null),
                                          action: () => {
                                              (0, tt.i)({ quest: e, sourceQuestContent: u, refreshOnOpen: !0 });
                                          },
                                          leadingAccessory: {
                                              type: "icon",
                                              icon: k.RefreshIcon,
                                              color: "currentColor",
                                          },
                                      }),
                                  }),
                          ],
                      }),
                  });
              },
              children: (t) => (0, s.jsx)(i.$, { ...X, ...t, icon: D ? J.ChevronSmallUpIcon : K.ChevronSmallDownIcon }),
          });
}
function tC(t) {
    let {
            quest: e,
            surface: n,
            analyticsCtxQuestContent: r,
            analyticsCtxSourceQuestContent: a,
            analyticsCtxQuestContentPosition: l,
            analyticsCtxQuestContentRowIndex: u,
            size: C,
            isQuestAccessSuspended: d,
        } = t,
        A = (0, o.RR)({ quest: e }),
        x = (0, j.wW)(),
        I = (0, o.Vn)(e),
        f = (0, o.fc)(e),
        [O, S, _] = (0, o.Qo)(e, f);
    return I || O === U.X0.DESKTOP
        ? (0, s.jsx)(i.$, {
              variant: "secondary",
              size: C,
              disabled: !0,
              text: L.intl.string(L.t["9KoPyB"]),
              fullWidth: !0,
          })
        : A && n === c.V3.QUEST_HOME_TILE_FOOTER
          ? (0, s.jsx)(i.$, {
                size: C,
                variant: "secondary",
                onClick: () => {
                    d
                        ? (0, T.FS)()
                        : (0, b.se)(
                              { quest: e },
                              {
                                  content: r,
                                  ctaContent: E.Cy.CONNECT_CONSOLE,
                                  position: l,
                                  rowIndex: u,
                                  impressionId: x(),
                                  sourceQuestContent: a,
                              },
                          );
                },
                text: L.intl.string(L.t.Cfye4v),
                fullWidth: !0,
                "aria-disabled": d || void 0,
            })
          : (0, s.jsx)(F, {
                quest: e,
                analyticsCtxQuestContent: r,
                analyticsCtxSourceQuestContent: a,
                analyticsCtxQuestContentPosition: l,
                analyticsCtxQuestContentRowIndex: u,
                isQuestAccessSuspended: d,
            });
}
function td(t) {
    let {
            quest: e,
            surface: n,
            analyticsCtxQuestContent: o,
            analyticsCtxSourceQuestContent: r,
            analyticsCtxQuestContentPosition: a,
            analyticsCtxQuestContentRowIndex: l,
            size: u,
            isQuestAccessSuspended: C,
        } = t,
        { hasAlreadyLinked: d } = (0, q.U)(e),
        A = (0, j.wW)();
    if (!0 === d)
        return n === c.V3.QUEST_BAR_FOOTER
            ? (0, s.jsx)(i.$, {
                  size: u,
                  fullWidth: !0,
                  variant: "secondary",
                  text: (0, M.wr)(e),
                  onClick: () => {
                      C
                          ? (0, T.FS)()
                          : (0, b.pu)(e, {
                                content: o,
                                ctaContent: E.Cy.OPEN_GAME_LINK,
                                position: a,
                                impressionId: A(),
                                sourceQuestContent: r,
                            });
                  },
                  "aria-disabled": C || void 0,
              })
            : (0, s.jsx)(i.$, {
                  size: u,
                  fullWidth: !0,
                  variant: (0, c.wX)(n),
                  text: L.intl.string(L.t.SHZo2x),
                  onClick: () => {
                      C ? (0, T.FS)() : (0, T._x)({ quest: e, sourceQuestContent: r });
                  },
                  "aria-disabled": C || void 0,
              });
    let x = (0, c.b2)(n);
    return (0, s.jsx)(i.$, {
        size: u,
        fullWidth: !0,
        variant: (0, c.wX)(n),
        icon: x ? void 0 : P.ExperimentalGameControllerLinkIcon,
        text: x ? L.intl.string(L.t.SHZo2x) : L.intl.string(L.t.sbdnpw),
        "aria-disabled": C || void 0,
        onClick: () => {
            C
                ? (0, T.FS)()
                : ((0, v.r)({
                      type: p.F.CLICK_INTERNAL,
                      adCreativeType: Q.p.QUEST,
                      adCreativeId: e.id,
                      questContentCTA: E.Cy.OPEN_ACCOUNT_LINK_MODAL,
                      surfaceId: o,
                      sourceQuestContent: r,
                      impressionId: A(),
                      questContentPosition: a,
                      questContentRowIndex: l,
                  }),
                  (0, T._x)({ quest: e, sourceQuestContent: r }));
        },
    });
}
function tE(t) {
    let { quest: e, analyticsCtxSourceQuestContent: n, size: r, parentContainerRef: a, isQuestAccessSuspended: l } = t,
        { applications: u } = (0, o.fc)(e),
        c = { variant: "secondary", fullWidth: !0, size: r, text: L.intl.string(L.t["93PTEs"]) };
    return l
        ? (0, s.jsx)(i.$, { ...c, onClick: T.FS, "aria-disabled": !0 })
        : (0, s.jsx)(w.A, {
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
            size: o,
            analyticsCtxQuestContent: r,
            analyticsCtxSourceQuestContent: a,
            analyticsCtxQuestContentPosition: l,
            analyticsCtxQuestContentRowIndex: u,
            isQuestAccessSuspended: C,
        } = t,
        d = (0, b.bg)(e),
        A = (0, j.wW)();
    return 0 === d.length
        ? (0, s.jsx)(i.$, {
              size: o,
              fullWidth: !0,
              variant: (0, c.wX)(n, "primary"),
              text: L.intl.string(L.t.U7cCLU),
              icon: h.LinkExternalSmallIcon,
              iconPosition: "end",
              onClick: () => {
                  C
                      ? (0, T.FS)()
                      : (0, b.pu)(e, {
                            content: r,
                            ctaContent: E.Cy.OPEN_GAME_LINK,
                            position: l,
                            impressionId: A(),
                            sourceQuestContent: a,
                        });
              },
              "aria-disabled": C || void 0,
          })
        : (0, s.jsx)(tc, {
              quest: e,
              supportedQuestConsoles: d,
              surface: n,
              size: o,
              analyticsCtxQuestContent: r,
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
                analyticsCtxQuestContent: o,
                analyticsCtxSourceQuestContent: r,
                analyticsCtxQuestContentPosition: a,
                analyticsCtxQuestContentRowIndex: l,
                size: u,
                isQuestAccessSuspended: d = !1,
            } = t,
            E = C.useRef(null);
        return (0, A.I6)(e)
            ? (0, s.jsx)(td, {
                  quest: e,
                  surface: n,
                  analyticsCtxQuestContent: o,
                  analyticsCtxSourceQuestContent: r,
                  analyticsCtxQuestContentPosition: a,
                  analyticsCtxQuestContentRowIndex: l,
                  size: u,
                  isQuestAccessSuspended: d,
              })
            : (0, A.g5)(e) && n === c.V3.QUEST_HOME_TILE_FOOTER
              ? (0, s.jsx)(tC, {
                    quest: e,
                    surface: n,
                    size: u,
                    analyticsCtxQuestContent: o,
                    analyticsCtxSourceQuestContent: r,
                    analyticsCtxQuestContentPosition: a,
                    analyticsCtxQuestContentRowIndex: l,
                    isQuestAccessSuspended: d,
                })
              : (0, x.ui)(e) && n === c.V3.QUEST_BAR_FOOTER
                ? (0, s.jsx)("div", {
                      ref: E,
                      children: (0, s.jsx)(tE, {
                          quest: e,
                          analyticsCtxSourceQuestContent: r,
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
                        analyticsCtxQuestContent: o,
                        analyticsCtxSourceQuestContent: r,
                        analyticsCtxQuestContentPosition: a,
                        analyticsCtxQuestContentRowIndex: l,
                        isQuestAccessSuspended: d,
                    })
                  : (0, s.jsx)(i.$, {
                        size: u,
                        variant: "secondary",
                        disabled: !0,
                        text: L.intl.string(L.t["9KoPyB"]),
                        fullWidth: !0,
                    });
    },
    tI = function (t) {
        let {
            quest: e,
            taskType: n,
            surface: i,
            analyticsCtxQuestContent: o,
            analyticsCtxSourceQuestContent: r,
            analyticsCtxQuestContentPosition: a,
            analyticsCtxQuestContentRowIndex: l,
            size: u,
            isQuestAccessSuspended: c = !1,
        } = t;
        return (0, A.GL)(e)
            ? (0, s.jsx)(tx, {
                  quest: e,
                  surface: i,
                  size: u,
                  analyticsCtxQuestContent: o,
                  analyticsCtxSourceQuestContent: r,
                  analyticsCtxQuestContentPosition: a,
                  analyticsCtxQuestContentRowIndex: l,
                  isQuestAccessSuspended: c,
              })
            : (0, s.jsx)(y, {
                  quest: e,
                  taskType: n,
                  size: u,
                  surface: i,
                  analyticsCtxQuestContent: o,
                  analyticsCtxSourceQuestContent: r,
                  isQuestAccessSuspended: c,
              });
    },
    tf = function (t) {
        let { quest: e, size: n } = t,
            r = (0, o.S5)(e.config.expiresAt, { month: "numeric", day: "numeric" });
        return (0, s.jsx)(i.$, {
            variant: "secondary",
            disabled: !0,
            fullWidth: !0,
            size: n,
            text: L.intl.format(L.t["6p8BZx"], { expiryDate: r }),
        });
    },
    tT = function (t) {
        let {
            quest: e,
            taskType: n,
            analyticsCtxQuestContent: i,
            analyticsCtxSourceQuestContent: o,
            analyticsCtxQuestContentPosition: r,
            analyticsCtxQuestContentRowIndex: a,
            size: l,
            surface: u,
        } = t;
        return u === c.V3.QUEST_HOME_TILE_FOOTER
            ? (0, s.jsx)(N, {
                  quest: e,
                  taskType: n,
                  size: l,
                  surface: u,
                  analyticsCtxQuestContent: i,
                  analyticsCtxSourceQuestContent: o,
                  analyticsCtxQuestContentPosition: r,
                  analyticsCtxQuestContentRowIndex: a,
              })
            : (0, s.jsx)(tf, { quest: e, size: l });
    },
    tO = function (t) {
        let {
            quest: e,
            taskType: n,
            surface: o,
            analyticsCtxQuestContent: r,
            analyticsCtxSourceQuestContent: a,
            analyticsCtxQuestContentPosition: l,
            analyticsCtxQuestContentRowIndex: u,
            size: C,
            isQuestAccessSuspended: d = !1,
        } = t;
        return ((0, A.t)({ quest: e }) || (0, A.g5)(e)) && o === c.V3.QUEST_BAR_FOOTER && (0, x.ui)(e)
            ? (0, s.jsx)(i.$, {
                  size: C,
                  variant: "secondary",
                  disabled: !0,
                  text: L.intl.string(L.t["9KoPyB"]),
                  fullWidth: !0,
              })
            : (0, s.jsx)(tI, {
                  quest: e,
                  taskType: n,
                  surface: o,
                  analyticsCtxQuestContent: r,
                  analyticsCtxSourceQuestContent: a,
                  analyticsCtxQuestContentPosition: l,
                  analyticsCtxQuestContentRowIndex: u,
                  size: C,
                  isQuestAccessSuspended: d,
              });
    };
var tL = n(449010),
    tS = n(18437);
function t_(t) {
    switch (t) {
        case d.n.ACHIEVEMENT_IN_ACTIVITY:
        case d.n.PLAY_ACTIVITY:
        case d.n.WATCH_VIDEO:
            return E.Cy.START_QUEST;
        default:
            return E.Cy.ACCEPT_QUEST;
    }
}
function ty(t, e) {
    return (0, c.b2)(e) && !(0, A.K$)(t) && !(0, A.I6)(t) && (0, b.bg)(t).length > 0;
}
let tN = function (t) {
        var e, n;
        let {
                quest: r,
                taskType: a,
                size: u = "sm",
                surface: x,
                preClickCallback: S,
                isQuestAccessSuspended: _ = !1,
                analyticsCtxQuestContent: y,
                analyticsCtxSourceQuestContent: N,
                analyticsCtxQuestContentPosition: D,
                analyticsCtxQuestContentRowIndex: R,
            } = t,
            Q = {
                questContent: y,
                questContentCTA: t_(a),
                sourceQuestContent: N,
                questContentPosition: D,
                questContentRowIndex: R,
            },
            P = r.id,
            h = (0, c.b2)(x),
            { isEnrolling: v } = (0, g.cf)([m.A], () => ({ isEnrolling: m.A.isEnrolling(P) }), [P]),
            { icon: p, iconPosition: U } = h ? (0, T.Q_)(r) : { icon: (0, T.Oz)(r) },
            M = (0, tS.Ut)(),
            w = (function (t, e, n, s) {
                let { questContent: i, sourceQuestContent: r, questContentPosition: a } = n,
                    { launchInGameActivity: l } = (0, o.zW)(e),
                    u = (0, j.wW)(),
                    C = (0, c.b2)(s);
                if ((0, A.K$)(e))
                    return () => {
                        (0, T.Fy)(e);
                    };
                if (ty(e, s)) return null;
                switch (t) {
                    case d.n.ACHIEVEMENT_IN_ACTIVITY:
                    case d.n.PLAY_ACTIVITY:
                        return () => {
                            l();
                        };
                    case d.n.ACHIEVEMENT_IN_GAME:
                        return C
                            ? () => {
                                  (0, T._x)({ quest: e, sourceQuestContent: r });
                              }
                            : null;
                    case d.n.PLAY_ON_DESKTOP:
                        return C && (0, A.no)(e)
                            ? () => {
                                  (0, b.pu)(e, {
                                      content: i,
                                      position: a,
                                      ctaContent: E.Cy.OPEN_GAME_LINK,
                                      impressionId: u(),
                                      sourceQuestContent: r,
                                  });
                              }
                            : null;
                    case d.n.PLAY_ON_XBOX:
                    case d.n.PLAY_ON_PLAYSTATION:
                    default:
                        return null;
                }
            })(a, r, Q, x),
            { badge: q } = C.useContext(f.f),
            W = h
                ? (0, l.C0)(r)
                : (function (t, e) {
                      let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                          { features: s } = e.config;
                      switch (t) {
                          case d.n.WATCH_VIDEO:
                          case d.n.WATCH_VIDEO_ON_MOBILE:
                              return (0, I.WM)((0, A.Yh)(e), n && !(0, A.K$)(e));
                          case d.n.ACHIEVEMENT_IN_ACTIVITY:
                              return L.intl.string(L.t.CkUzLd);
                          case d.n.PLAY_ACTIVITY:
                              if (s.includes(O.Li.CLOUD_GAMING_ACTIVITY)) return L.intl.string(L.t["+qoymD"]);
                              return L.intl.string(L.t.E4kW5O);
                          default:
                              return L.intl.string(L.t.kUQLMJ);
                      }
                  })(a, r, q.duration),
            k = C.useContext(te.q),
            X =
                ((e = w ?? void 0),
                (n = ty(r, x) ? k?.setAutoOpen : void 0),
                a === d.n.WATCH_VIDEO
                    ? async () => {
                          await (0, T.e0)(r, {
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
                          let t = await (0, tL.Oy)(r.id, {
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
            loading: v,
            variant: (0, c.wX)(x, "primary"),
            onClick: () => {
                if (_) {
                    (M({
                        questId: P,
                        questContent: y,
                        questContentCTA: E.Cy.QUEST_ACCESS_SUSPENDED,
                        questContentPosition: D,
                        questContentRowIndex: R,
                        sourceQuestContent: N,
                    }),
                        (0, T.FS)());
                    return;
                }
                (S?.(), X());
            },
            text: W,
            icon: p,
            iconPosition: U,
            fullWidth: !0,
            "aria-disabled": _ || void 0,
        });
    },
    tg = function (t) {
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
            x = (0, o.Hv)();
        if (0 === Object.keys(e.config.taskConfigV2.tasks).length)
            return (0, s.jsx)(i.$, { variant: "primary", fullWidth: !0, size: "sm", text: L.intl.string(L.t.P84bAD) });
        let I = (0, c.cc)(e),
            f = (function () {
                switch (A) {
                    case c.UA.UNENROLLED:
                        return (0, s.jsx)(tN, {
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
                        return (0, s.jsx)(R, {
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
                        return (0, s.jsx)(N, {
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
                            text: L.intl.string(L.t.P84bAD),
                        });
                }
            })();
        return x && A !== c.UA.CLAIMED && A !== c.UA.EXPIRED && A !== c.UA.EXPIRED_CLAIMED
            ? (0, s.jsx)(r.A, { children: f })
            : f;
    };
