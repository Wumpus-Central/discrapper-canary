(n.r(t), n.d(t, { default: () => $ }));
var i = n(477900),
    r = n(582128),
    a = n(855986),
    s = n(94977),
    l = n(148810),
    o = n(521502),
    d = n(380610);
(n(323874), n(14289), n(35956));
var c = n(536637),
    u = n.n(c),
    _ = n(331322),
    E = n(834730),
    A = n(404778),
    f = n(43990),
    h = n(975807),
    I = n(146587),
    p = n(205624);
let m = r.memo(function (e) {
    let { url: t } = e,
        n = r.useMemo(() => (0, s.t)(t), [t]),
        a = "dads-stg.discord.tools" === new URL(t).hostname,
        [l] = r.useState(Date.now),
        o = n?.targetBuildOverride.discord_campaign_builder,
        d = r.useCallback(() => (0, h.A)(t), [t]);
    return (0, i.jsxs)(_.B, {
        className: p.i,
        gap: 12,
        padding: 16,
        fullWidth: !1,
        children: [
            (0, i.jsx)(E.E, {
                variant: "body-xs/semibold",
                color: "text-subtle",
                children: I.intl.string(a ? I.t.YH7r25 : I.t["7i6b0c"]),
            }),
            (0, i.jsx)(A.c, {}),
            null != o && null != n
                ? (0, i.jsxs)(_.B, {
                      gap: 12,
                      children: [
                          (0, i.jsxs)(_.B, {
                              gap: 4,
                              children: [
                                  (0, i.jsx)(E.E, {
                                      variant: "body-sm/normal",
                                      color: "text-subtle",
                                      children: I.intl.string("branch" === o.type ? I.t.p9TwTG : I.t.RCYGot),
                                  }),
                                  (0, i.jsx)(E.E, {
                                      variant: "body-md/semibold",
                                      color: "text-strong",
                                      lineClamp: 2,
                                      title: o.id,
                                      children: "id" === o.type ? o.id.slice(0, 7) : o.id,
                                  }),
                              ],
                          }),
                          "" !== n.expiresAt &&
                              (0, i.jsx)(E.E, {
                                  variant: "body-xs/normal",
                                  color: "text-subtle",
                                  title: n.expiresAt,
                                  children: I.intl.formatToPlainString(
                                      Date.parse(n.expiresAt) <= l ? I.t["4OJ/F8"] : I.t.BKITAL,
                                      { time: u()(n.expiresAt).from(l) },
                                  ),
                              }),
                      ],
                  })
                : (0, i.jsx)(E.E, {
                      variant: "body-sm/normal",
                      color: "text-subtle",
                      children: I.intl.string(I.t.l9qBG8),
                  }),
            (0, i.jsx)(A.c, {}),
            (0, i.jsx)(f.$, { text: I.intl.string(I.t.q5jLJB), onClick: d, fullWidth: !0 }),
        ],
    });
});
n(321073);
var g = n(503698),
    T = n.n(g),
    S = n(284009),
    N = n.n(S),
    C = n(939249),
    O = n(173936),
    R = n(28863),
    y = n(885574),
    L = n(579872),
    b = n(495867),
    D = n(280977);
let v = r.memo(function (e) {
    let { className: t } = e;
    return (0, i.jsxs)("svg", {
        width: "57",
        height: "40",
        viewBox: "0 0 57 40",
        fill: "none",
        className: t,
        children: [
            (0, i.jsx)("path", {
                d: "M49.4949 36H3.9596C1.78182 36 0 34.2486 0 32.1081V3.89189C0 1.75135 1.78182 0 3.9596 0H49.4949C51.6727 0 53.4545 1.75135 53.4545 3.89189V32.1081C53.4545 34.2486 51.6727 36 49.4949 36Z",
                className: D.wT,
            }),
            (0, i.jsx)("path", {
                d: "M44.5456 10.8889H25.7375C24.6486 10.8889 23.7577 9.99798 23.7577 8.90909C23.7577 7.8202 24.6486 6.92929 25.7375 6.92929H44.5456C45.6345 6.92929 46.5254 7.8202 46.5254 8.90909C46.5254 9.99798 45.6345 10.8889 44.5456 10.8889ZM19.7981 10.8889C18.7092 10.8889 17.8183 9.99798 17.8183 8.90909C17.8183 7.8202 18.7092 6.92929 19.7981 6.92929C20.887 6.92929 21.7779 7.8202 21.7779 8.90909C21.7779 9.99798 20.887 10.8889 19.7981 10.8889ZM44.5456 19.798H25.7375C24.6486 19.798 23.7577 18.9071 23.7577 17.8182C23.7577 16.7293 24.6486 15.8384 25.7375 15.8384H44.5456C45.6345 15.8384 46.5254 16.7293 46.5254 17.8182C46.5254 18.9071 45.6345 19.798 44.5456 19.798ZM19.7981 19.798C18.7092 19.798 17.8183 18.9071 17.8183 17.8182C17.8183 16.7293 18.7092 15.8384 19.7981 15.8384C20.887 15.8384 21.7779 16.7293 21.7779 17.8182C21.7779 18.9071 20.887 19.798 19.7981 19.798ZM31.6365 28.7071H25.7375C24.6486 28.7071 23.7577 27.8162 23.7577 26.7273C23.7577 25.6384 24.6486 24.7475 25.7375 24.7475H31.6365C32.7254 24.7475 33.6163 25.6384 33.6163 26.7273C33.6163 27.8162 32.7254 28.7071 31.6365 28.7071ZM19.7981 28.7071C18.7092 28.7071 17.8183 27.8162 17.8183 26.7273C17.8183 25.6384 18.7092 24.7475 19.7981 24.7475C20.887 24.7475 21.7779 25.6384 21.7779 26.7273C21.7779 27.8162 20.887 28.7071 19.7981 28.7071Z",
                className: D.lk,
            }),
            (0, i.jsx)("path", {
                d: "M3.9596 36H13.8586V0H3.9596C1.78182 0 0 1.78182 0 3.9596V32.0404C0 34.2182 1.78182 36 3.9596 36Z",
                className: D.$U,
            }),
            (0, i.jsx)("path", {
                d: "M6.9293 10.8889C5.24647 10.8889 3.9596 9.60202 3.9596 7.91919C3.9596 6.23636 5.24647 4.94949 6.9293 4.94949C8.61212 4.94949 9.89899 6.23636 9.89899 7.91919C9.89899 9.60202 8.61212 10.8889 6.9293 10.8889ZM6.9293 20.7879C5.24647 20.7879 3.9596 19.501 3.9596 17.8182C3.9596 16.1354 5.24647 14.8485 6.9293 14.8485C8.61212 14.8485 9.89899 16.1354 9.89899 17.8182C9.89899 19.501 8.61212 20.7879 6.9293 20.7879ZM6.9293 30.6869C5.24647 30.6869 3.9596 29.4 3.9596 27.7172C3.9596 26.0343 5.24647 24.7475 6.9293 24.7475C8.61212 24.7475 9.89899 26.0343 9.89899 27.7172C9.89899 29.4 8.61212 30.6869 6.9293 30.6869Z",
                className: D.Vu,
            }),
            (0, i.jsx)("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M41.4328 33L46 37.7129L43.7836 40L37 32.9999L39.2164 30.7128L39.2165 30.7129L43.7836 26L46 28.2871L41.4328 33Z",
                className: D.r_,
            }),
            (0, i.jsx)("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M54.7821 35.2871L54.7841 35.2892L57 33.0021L50.2159 26L48 28.2871L52.5662 33L48 37.7129L50.2159 40L54.7821 35.2871Z",
                className: D.r_,
            }),
        ],
    });
});
var P = n(957565),
    M = n(975571),
    U = n(723702),
    w = n(435558),
    G = n.n(w),
    x = n(46653),
    k = n(986238),
    F = n(652215),
    B = n(100281);
function V(e) {
    let { url: t } = e,
        [n, a] = r.useState(!1),
        s = r.useRef(void 0),
        l = r.useCallback(() => {
            n ||
                (0, P.C)(t, () => {
                    (a(!0), (s.current = setTimeout(() => a(!1), 2e3)));
                });
        }, [t, n]);
    return (
        r.useEffect(() => () => clearTimeout(s.current), []),
        P.p5
            ? (0, i.jsxs)(C.D, {
                  className: T()(B.S, n ? B.pG : null),
                  onClick: l,
                  children: [
                      (0, i.jsx)(O.LinkIcon, { size: "md", color: "currentColor", className: B.n7 }),
                      n ? I.intl.string(I.t.GmrIJY) : I.intl.string(I.t.iVzBOh),
                  ],
              })
            : null
    );
}
function H(e) {
    let {
        subHead: t,
        buildDetails: n,
        variant: a,
        buttonClick: s,
        buttonText: l,
        disabled: o = !1,
        submitting: d = !1,
    } = e;
    return (0, i.jsxs)(r.Fragment, {
        children: [
            (0, i.jsxs)("div", {
                className: B.NT,
                children: [
                    (0, i.jsx)(E.E, { variant: "body-sm/medium", className: B.V$, children: t }),
                    (0, i.jsx)("div", { className: B.Jb, children: n }),
                ],
            }),
            (0, i.jsx)(f.$, { text: l, loading: d, variant: a, onClick: s, fullWidth: !0, disabled: o }),
        ],
    });
}
let j = function (e) {
    let { loading: t = !1, currentOverrides: n, linkMeta: a, url: s, applyBuildOverride: l, clearBuildOverride: o } = e,
        [d, c] = r.useState(!1),
        u = r.useCallback(() => {
            d || (c(!0), l().catch(() => c(!1)));
        }, [l, d]),
        _ = r.useCallback(() => {
            d || (c(!0), o().catch(() => c(!1)));
        }, [o, d]);
    return (0, i.jsxs)("div", {
        className: B.iE,
        children: [
            (0, i.jsxs)(E.E, {
                variant: "body-xs/normal",
                className: B.lS,
                children: [
                    (0, i.jsx)("strong", {
                        className: B.DD,
                        children:
                            null != a && null != a.releaseChannel
                                ? I.intl.formatToPlainString(I.t.bFj63b, { releaseChannel: a.releaseChannel })
                                : I.intl.string(I.t.Wj3LW4),
                    }),
                    (0, i.jsx)(R.Anchor, {
                        className: B.Pl,
                        href: M.A.getArticleURL(F.MVz.BUILD_OVERRIDE_EMBED),
                        target: "_blank",
                        children: (0, i.jsx)(y.CircleInformationIcon, {
                            size: "xs",
                            color: "currentColor",
                            className: B.G,
                        }),
                    }),
                    t ? null : (0, i.jsx)(V, { url: s }),
                ],
            }),
            (0, i.jsxs)("div", {
                className: B.Qs,
                children: [
                    (0, i.jsx)(v, { className: B.Kk }),
                    t
                        ? (0, i.jsxs)(r.Fragment, {
                              children: [
                                  (0, i.jsxs)("div", {
                                      className: B.NT,
                                      children: [
                                          (0, i.jsx)("div", { className: T()(B.Pz, B.w9) }),
                                          (0, i.jsx)("div", { className: B.Pz }),
                                      ],
                                  }),
                                  (0, i.jsx)("div", { className: B.MM }),
                              ],
                          })
                        : (function (e) {
                              let t,
                                  n,
                                  i,
                                  {
                                      currentOverrides: r,
                                      linkMeta: a,
                                      applyBuildOverride: s,
                                      clearBuildOverride: l,
                                      submitting: o,
                                  } = e,
                                  d = ["discord_web"];
                              U.isPlatformEmbedded || d.push("discord_marketing", "discord_developers");
                              let c = (function (e, t) {
                                  if (null == e || null == t) return { valid: !1, reason: I.intl.string(I.t.d34xi4) };
                                  let {
                                          releaseChannel: n,
                                          expiresAt: i,
                                          validForUserIds: r,
                                          allowedVersions: a,
                                          targetBuildOverride: s,
                                      } = e,
                                      l = Object.keys(s);
                                  if (0 === G().intersection(l, t).length)
                                      return {
                                          valid: !1,
                                          reason: I.intl.formatToPlainString(I.t.wySUzv, {
                                              requestedTargets: l.map((e) => k.v_[e] ?? "unknown").join(", "),
                                          }),
                                      };
                                  if (null != n && n !== window.GLOBAL_ENV.RELEASE_CHANNEL) {
                                      let e =
                                          n === F.BIo.PTB
                                              ? n.toUpperCase()
                                              : `${n.charAt(0).toUpperCase()}${n.slice(1)}`;
                                      return {
                                          valid: !1,
                                          reason: I.intl.formatToPlainString(I.t.GOEF0C, { releaseChannel: e }),
                                      };
                                  }
                                  if (null != a) {
                                      1;
                                      return {
                                          valid: !1,
                                          reason: I.intl.formatToPlainString(I.t.GOEF0C, {
                                              releaseChannel: a.join(", "),
                                          }),
                                      };
                                  }
                                  let o = null != i ? new Date(i).getTime() : null;
                                  return null != o && o < Date.now()
                                      ? { valid: !1, reason: I.intl.string(I.t["8eRE6S"]) }
                                      : r.length > 0 && !r.includes(x.default.getId())
                                        ? { valid: !1, reason: I.intl.string(I.t.qZgV0a) }
                                        : { valid: !0 };
                              })(a, d);
                              if (!c.valid) {
                                  var u;
                                  return (
                                      (u = c.reason),
                                      H({
                                          subHead: I.intl.string(I.t.ODXApH),
                                          variant: "secondary",
                                          buttonText: "Invalid",
                                          buildDetails: u,
                                          disabled: !0,
                                      })
                                  );
                              }
                              N()(
                                  null != a,
                                  "BuildOverrideEmbed.renderResolved: linkMeta should never be null if resolved",
                              );
                              let { discord_web: _, discord_developers: E } = a.targetBuildOverride,
                                  A = _ ?? E;
                              return (
                                  (N()(
                                      null != A,
                                      "BuildOverrideEmbed.renderResolved: linkMeta.targetBuildOverride.discord_web or linkMeta.targetBuildOverride.discord_developers should never be null if resolved",
                                  ),
                                  null == r || null == r.discord_web
                                      ? 1
                                      : A.id !== r.discord_web.id || A.type !== r.discord_web.type)
                                      ? ((n = I.intl.string(I.t.nOunHC)), (t = s), (i = "primary"))
                                      : ((n = I.intl.string(I.t.tX4xrt)), (t = l), (i = "critical-primary")),
                                  H({
                                      subHead: I.intl.string("branch" === A.type ? I.t.p9TwTG : I.t.RCYGot),
                                      buildDetails: A.id,
                                      buttonClick: function () {
                                          b.A.isConnected()
                                              ? L.A.show({
                                                    title: I.intl.string(I.t.tiu1ly),
                                                    body: I.intl.string(I.t["zK+lqW"]),
                                                    onConfirm: t,
                                                    cancelText: I.intl.string(I.t["ETE/oC"]),
                                                    confirmText: I.intl.string(I.t["QDX/qu"]),
                                                    confirmVariant: "critical-primary",
                                                })
                                              : t();
                                      },
                                      buttonText: n,
                                      variant: i,
                                      submitting: o,
                                  })
                              );
                          })({
                              currentOverrides: n,
                              linkMeta: a,
                              applyBuildOverride: u,
                              clearBuildOverride: _,
                              submitting: d,
                          }),
                ],
            }),
        ],
    });
};
var W = n(390486);
async function Y() {
    (await (0, l.iD)(), window.location.reload(!0));
}
let K = r.memo(function (e) {
        let { url: t } = e,
            n = (0, a.cf)([o.A], () => o.A.getCurrentBuildOverride()),
            s = (0, a.bG)([o.A], () => o.A.getBuildOverride(t)),
            { payload: c, validatedURL: u } = s,
            _ = n.state === o.U.Resolving || s.state === o.U.Resolving,
            E = r.useCallback(
                () =>
                    (0, d.h4)(s.url) && null != s.override
                        ? (async function (e) {
                              if (200 !== (await (0, l.Zk)(e)).status) throw Error("Build override couldn't apply");
                              window.location.reload(!0);
                          })(s.override?.targetBuildOverride)
                        : null == c
                          ? Promise.reject(Error("Invalid override payload"))
                          : ((0, W.R6)(s.override, c),
                            (async function (e) {
                                if (200 !== (await (0, l.oA)(e)).status) throw Error("Build override couldn't apply");
                                window.location.reload(!0);
                            })(c)),
                [c, s],
            );
        return null != u
            ? (0, i.jsx)(j, {
                  loading: _,
                  linkMeta: s.override,
                  currentOverrides: n.overrides,
                  applyBuildOverride: E,
                  clearBuildOverride: Y,
                  url: u,
              })
            : null;
    }),
    $ = r.memo(function (e) {
        let { url: t } = e;
        return (0, s.e)(t) ? (0, i.jsx)(m, { url: t }) : (0, i.jsx)(K, { url: t });
    });
