(n.d(t, { oI: () => ev, cT: () => eg }), n(323874), n(14289), n(35956));
var r = n(477900),
    l = n(582128),
    u = n(503698),
    s = n.n(u),
    o = n(727522),
    i = n(134559),
    a = n(855986),
    c = n(289873),
    d = n(765548),
    f = n(477754),
    m = n(956518),
    p = n(559447),
    E = n(645131),
    h = n(296872);
let g = (0, a.UT)(E.A, {
    getQueryId: (e) => (null != e ? `embedded-app-csp:${e}` : null),
    get: (e) => (null != e ? E.A.getPolicy(e) : null),
    load: async (e) => {
        null != e && (await (0, p.yr)(e));
    },
});
var b = n(115560),
    v = n(331322),
    S = n(534514),
    x = n(834730),
    y = n(43990),
    A = n(146587),
    j = n(919549);
function w(e) {
    let { popup: t, onOpenPopup: n } = e,
        l = (function (e) {
            switch (e) {
                case "idle":
                    return null;
                case "waiting":
                    return A.intl.string(A.t.HQciZk);
                case "closed":
                    return A.intl.string(A.t.FCbNa3);
                case "blocked":
                    return A.intl.string(A.t["3horqQ"]);
            }
        })(t);
    return (0, r.jsx)("div", {
        className: j.G,
        children: (0, r.jsxs)(v.B, {
            className: j.Q,
            direction: "vertical",
            align: "center",
            gap: 12,
            children: [
                (0, r.jsx)(S.D, { variant: "heading-lg/semibold", children: A.intl.string(A.t.WtSSb8) }),
                (0, r.jsx)(x.E, {
                    variant: "body-md/normal",
                    color: "text-muted",
                    children: A.intl.string(A.t.Jecn0l),
                }),
                (0, r.jsx)(y.$, {
                    variant: "primary",
                    text: (function (e) {
                        switch (e) {
                            case "idle":
                                return A.intl.string(A.t.JR4xVI);
                            case "waiting":
                                return A.intl.string(A.t["4we2oA"]);
                            case "closed":
                            case "blocked":
                                return A.intl.string(A.t["+AbHxM"]);
                        }
                    })(t),
                    onClick: n,
                }),
                (0, r.jsx)("div", {
                    role: "status",
                    children:
                        null != l
                            ? (0, r.jsx)(x.E, { variant: "body-sm/normal", color: "text-muted", children: l })
                            : null,
                }),
            ],
        }),
    });
}
var R = n(945810);
let I = (0, R.mj)({
    name: "2026-10-embedded-app-storage-access",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
var O = n(676279);
let N = new Set(),
    M = new Set();
function T(e) {
    if (!N.has(e)) for (let t of (N.add(e), M)) t();
}
function C(e) {
    return (
        M.add(e),
        () => {
            M.delete(e);
        }
    );
}
function L(e, t, n) {
    return `${e}/.discord/storage-access/${t}?host=${encodeURIComponent(n.location.origin)}`;
}
let _ = { status: "ready" },
    k = { status: "checking" };
var P = n(731640),
    F = n(182025),
    U = n(267102),
    $ = n(440454),
    D = n(484697),
    H = n(413599),
    W = n(203982);
let G = (0, R.mj)({
    name: "2026-10-embedded-app-shim-v2",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
var Q = n(851907),
    Y = n(435558),
    B = n(192308),
    X = n(186111),
    K = n(712687),
    V = n(652215),
    J = n(775602);
let Z = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);
function q(e) {
    return (
        null != e &&
        "isContentEditable" in e &&
        (!!e.isContentEditable ||
            "textbox" === e.getAttribute("role") ||
            "TEXTAREA" === e.tagName ||
            ("INPUT" === e.tagName && !Z.has(e.type)))
    );
}
let z = (0, Y.debounce)((e) => {
        setTimeout(e, 0);
    }, 50),
    ee = ["allow-pointer-lock", "allow-scripts", "allow-same-origin", "allow-forms"];
var et = n(333007),
    en = n(866665),
    er = n(955418),
    el = n(533550);
function eu(e) {
    let { iframeId: t } = e,
        n = l.useSyncExternalStore(er.SV, er.NO);
    if ((l.useEffect(() => () => (0, er.ny)(t), [t]), null == n || n.iframeId !== t)) return null;
    let u = (0, D.fl)(t);
    return null == u ? null : et.createPortal((0, r.jsx)(es, { tooltip: n, iframe: u }), u.ownerDocument.body);
}
function es(e) {
    let { tooltip: t, iframe: n } = e,
        [, u] = l.useReducer((e) => e + 1, 0);
    l.useLayoutEffect(() => {
        u();
    }, []);
    let s = n.getBoundingClientRect(),
        o = s.left + Math.min(Math.max(t.x, 0), s.width),
        i = s.top + Math.min(Math.max(t.y, 0), s.height);
    return (0, r.jsx)(en.m, {
        text: t.text,
        keyboardShortcut: t.shortcut,
        position: t.position ?? "top",
        align: t.align ?? "center",
        forceOpen: !0,
        positionKey: `${o},${i}`,
        children: (0, r.jsx)("span", { className: el.Y, style: { left: o, top: i } }),
    });
}
var eo = n(673953),
    ei = n(342296),
    ea = n(777977),
    ec = n(504115);
function ed(e) {
    let { iframeId: t } = e,
        n = l.useSyncExternalStore(ea.$P, ea.Eh);
    if ((l.useEffect(() => () => (0, ea.OR)(t), [t]), null == n || n.iframeId !== t)) return null;
    let u = (0, D.fl)(t);
    return null == u ? null : et.createPortal((0, r.jsx)(ef, { popout: n, iframe: u }), u.ownerDocument.body);
}
function ef(e) {
    let { popout: t, iframe: n } = e,
        u = l.useRef(null),
        [, s] = l.useReducer((e) => e + 1, 0);
    (l.useLayoutEffect(() => {
        s();
    }, []),
        l.useEffect(() => {
            let e = n.ownerDocument.defaultView;
            if (null != e) return (e.addEventListener("blur", r), () => e.removeEventListener("blur", r));
            function r() {
                n.ownerDocument.activeElement === n && (0, ea.OR)(t.iframeId);
            }
        }, [n, t.iframeId]));
    let o = n.getBoundingClientRect(),
        i = o.left + Math.min(Math.max(t.x, 0), o.width),
        a = o.top + Math.min(Math.max(t.y, 0), o.height);
    return (0, r.jsx)(ei.A, {
        userId: t.userId,
        guildId: t.guildId,
        channelId: t.channelId,
        targetElementRef: u,
        shouldShow: !0,
        position: "right",
        align: "top",
        appContext: (0, eo.cH)(n),
        positionKey: `${i},${a}`,
        clickTrap: !0,
        onRequestClose: () => (0, ea.OR)(t.iframeId),
        children: () => (0, r.jsx)("span", { ref: u, className: ec.Y, style: { left: i, top: a } }),
    });
}
var em = n(809685),
    ep = n(429582),
    eE = n(698398);
let eh = "autoplay; encrypted-media",
    eg = { background: "transparent", colorScheme: "normal" };
function eb(e) {
    let {
            url: t,
            className: n,
            style: u,
            shouldRefocus: s,
            closeLayersOnBlur: c = s,
            queryParams: p,
            allowPopups: E = !1,
            referrerPolicy: v = "origin",
            onLoad: S,
            onIframeMount: x,
            onIframeUnmount: y,
            onGuestReload: A,
            contextSource: j,
            nativeView: w = !1,
        } = e,
        R = (0, Q.xi)({}),
        I = (0, o.useMemoOne)(() => (0, b.A)(), [t]),
        O = l.useRef(null),
        [N, M] = l.useState(!1),
        T = G.useConfig({ location: "EmbedIFrame" }).enabled ? 2 : 1,
        C = w && !N && (0, ep.H9)(T),
        L = (function (e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : window,
                r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : t,
                u = (0, a.bG)([J.Ay], () => J.Ay.keyboardModeEnabled),
                s = (function () {
                    let e = (0, B.re)(
                            (e) =>
                                !Object.entries(e).every((e) => {
                                    let [t, n] = e;
                                    return 0 === n.length;
                                }),
                        ),
                        t = (0, a.bG)([K.A], () => K.A.isOpen()),
                        n = (0, a.bG)([X.A], () => X.A.hasLayers()),
                        [r, u] = l.useState(!1),
                        s = (0, U.aL)();
                    return (
                        l.useEffect(() => {
                            function e() {
                                u(!0);
                            }
                            function t() {
                                u(!1);
                            }
                            return (
                                s.subscribe(V.jej.POPOUT_SHOW, e),
                                s.subscribe(V.jej.POPOUT_HIDE, t),
                                () => {
                                    (s.unsubscribe(V.jej.POPOUT_SHOW, e), s.unsubscribe(V.jej.POPOUT_HIDE, t));
                                }
                            );
                        }, [s]),
                        e || t || r || n
                    );
                })(),
                [o, i] = l.useState(!1),
                c = (0, U.aL)();
            return (
                l.useEffect(() => {
                    if (r) return (n.addEventListener("blur", e), () => n.removeEventListener("blur", e));
                    function e() {
                        s && (c.dispatch(V.jej.POPOUT_CLOSE), W._.dispatch(V.jej.CONTEXT_MENU_CLOSE));
                    }
                }, [n, s, r, c]),
                l.useEffect(() => {
                    if (u || !o || !t) return;
                    let { current: r } = e,
                        l = s,
                        i = null;
                    function a(t) {
                        let r = t.relatedTarget;
                        (null != i && clearTimeout(i),
                            (i = setTimeout(() => {
                                ((i = null),
                                    (null != r && ("BUTTON" !== r.tagName || r.hasAttribute("aria-expanded"))) ||
                                        l ||
                                        z(() => {
                                            if (l) return;
                                            let { activeElement: t } = n.document;
                                            t?.tagName === "IFRAME" || q(t) || e.current?.focus();
                                        }));
                            }, 100)));
                    }
                    r?.addEventListener("focusout", a);
                    let { activeElement: c } = n.document;
                    return (
                        c?.tagName === "IFRAME" || q(c) || l || r?.focus(),
                        () => {
                            (null != i && clearTimeout(i), r?.removeEventListener("focusout", a), (l = !0));
                        }
                    );
                }, [t, o, u, e, n, s]),
                i
            );
        })(O, s && !C, null == R ? window : R, c),
        _ = (function (e) {
            let t = (0, h.XF)("useEmbeddedAppCSP"),
                n = t && null != e ? (0, m.S)(e) : null,
                { data: r, error: l } = g(n);
            return t
                ? null == n
                    ? { status: "developer-served" }
                    : null != r
                      ? { status: "ready", policy: r, routerOrigin: n }
                      : null != l
                        ? { status: "failed" }
                        : { status: "loading" }
                : { status: "not-enforced" };
        })(t),
        k = "ready" === _.status ? (_.policy.thirdPartyFrames ? void 0 : "object-src 'none'") : void 0,
        Y = { ...p, frame_id: I, platform: i.v.DESKTOP, discord_shim: `${T}` },
        Z = null != t ? `${t}?${new URLSearchParams(Y)}` : null,
        et = (function (e) {
            let { allowPopups: t } = e,
                n = ee;
            return (t && (n = [...ee, "allow-popups", "allow-popups-to-escape-sandbox"]), n.join(" "));
        })({ allowPopups: E }),
        [en, el] = l.useState(!1),
        es = (0, a.bG)([H.A], () => H.A.theme),
        eo = { ...u };
    null == eo.colorScheme && (eo.colorScheme = es === V.NJ8.LIGHT ? "light" : "dark");
    let ei = l.useRef(null);
    function ec(e) {
        ((0, P.Ww)(I)?.event({ step: F.aY.IFRAME_LOAD }),
            ei.current === I && ((0, er.ny)(I), (0, em.ir)(I), (0, ea.OR)(I), A?.(I)),
            (ei.current = I),
            null != e.contentWindow && e.contentWindow.postMessage([$.A.HELLO, Y], t ?? ""),
            L(!0),
            S?.(e));
    }
    let ef = l.useRef(null),
        { colorScheme: eE } = eo,
        eg = (0, d.A)(() =>
            null != Z ? { src: Z, sandbox: et, allow: eh, referrerPolicy: v, colorScheme: eE, csp: k } : null,
        ),
        eb = (0, d.A)(ec),
        ev = (0, d.A)(() => {
            j.type === f.f.FRAME &&
                null != Z &&
                (0, P.zN)(j.frameId)?.event({ step: F.aY.IFRAME_CREATED, iframeId: I, url: Z });
        }),
        eS = l.useCallback(
            (e) => {
                if (((O.current = e), null == e)) {
                    (ef.current?.destroy(), (ef.current = null), (0, D.$9)(I));
                    return;
                }
                let t = eg();
                (C &&
                    null != t &&
                    ((ef.current = (0, ep.xW)(
                        e,
                        I,
                        t,
                        () => eb(e),
                        () => M(!0),
                    )),
                    null == ef.current && M(!0)),
                    (0, D.M7)(I, e),
                    null != e.contentWindow && (0, D.Yt)(e.contentWindow, I),
                    ev());
            },
            [I, C, eg, eb, ev],
        );
    return (l.useEffect(() => () => (0, em.ir)(I), [I]),
    !(function (e, t) {
        let {
                onIframeMount: n,
                onIframeUnmount: r,
                isNewIframe: u = !0,
                isIframeRetiring: s = !0,
                contextSource: o,
            } = t,
            i = l.useRef(n),
            a = l.useRef(r),
            c = l.useRef(u),
            d = l.useRef(s),
            f = l.useRef(o);
        (l.useEffect(() => {
            ((i.current = n), (a.current = r), (c.current = u), (d.current = s), (f.current = o));
        }),
            l.useEffect(
                () => (
                    c.current &&
                        (W._.dispatch(V.jej.IFRAME_MOUNT, { id: e, data: { contextSource: f.current } }),
                        i.current?.(e)),
                    () => {
                        d.current && (W._.dispatch(V.jej.IFRAME_UNMOUNT, { id: e }), a.current?.(e));
                    }
                ),
                [e],
            ));
    })(I, { onIframeMount: x, onIframeUnmount: y, contextSource: (0, o.useMemoOne)(() => j, [t]) }),
    l.useEffect(() => {
        function e(e) {
            let { resizing: t } = e;
            el(t);
        }
        return (
            W._.subscribe(V.jej.MANUAL_IFRAME_RESIZING, e),
            () => {
                W._.unsubscribe(V.jej.MANUAL_IFRAME_RESIZING, e);
            }
        );
    }, []),
    l.useEffect(() => {
        ef.current?.setInputSuspended(en);
    }, [en, eS]),
    l.useEffect(() => {
        null != eE && ef.current?.setColorScheme(eE);
    }, [eE, eS]),
    en && (eo.pointerEvents = "none"),
    "loading" === _.status || "failed" === _.status)
        ? null
        : null != Z
          ? (0, r.jsxs)(r.Fragment, {
                children: [
                    C
                        ? (0, r.jsx)(
                              "iframe",
                              {
                                  ref: eS,
                                  style: { ...eo, colorScheme: "normal", pointerEvents: "none" },
                                  sandbox: "",
                                  className: n,
                              },
                              "native-view",
                          )
                        : (0, r.jsx)(
                              "iframe",
                              {
                                  ref: eS,
                                  csp: k,
                                  style: eo,
                                  allow: eh,
                                  referrerPolicy: v,
                                  onLoad: (e) => ec(e.currentTarget),
                                  sandbox: et,
                                  className: n,
                                  src: Z,
                              },
                              "page",
                          ),
                    (0, r.jsx)(eu, { iframeId: I }),
                    (0, r.jsx)(ed, { iframeId: I }),
                ],
            })
          : null;
}
function ev(e) {
    var t;
    let {
            transparentWhileLoading: n = !1,
            spinnerWhileLoading: u = !1,
            placeholderClassName: o,
            onWaitingOnUserChange: i,
            ...a
        } = e,
        { onLoad: d, contextSource: p } = a,
        [E, h] = l.useState(!1),
        g = E && p.type === f.f.FRAME ? p.frameId : null,
        b = (0, U._o)();
    l.useLayoutEffect(() => {
        null != g && (0, P.zN)(g)?.event({ step: F.aY.FRAME_SHOWN, view: b });
    }, [g, b]);
    let v =
            ((t = a.url),
            (0, O.nr)()
                ? (function (e, t) {
                      let n =
                              I.useConfig({ location: "useEmbeddedAppStorageAccess" }).enabled && null != e
                                  ? (0, m.S)(e)
                                  : null,
                          { cookiesWork: r, markCookiesWork: u } = (function (e, t) {
                              let [n, r] = l.useState(null),
                                  u = l.useSyncExternalStore(C, () => null != e && N.has(e));
                              l.useEffect(() => {
                                  if (null == e || N.has(e)) return;
                                  let n = !0;
                                  return (
                                      !(async function (e) {
                                          let l;
                                          try {
                                              l = await new Promise((n) => {
                                                  let r = t.document.createElement("iframe");
                                                  function l(e) {
                                                      (t.clearTimeout(s),
                                                          t.removeEventListener("message", u),
                                                          r.remove(),
                                                          n(e));
                                                  }
                                                  function u(t) {
                                                      t.origin === e &&
                                                          t.source === r.contentWindow &&
                                                          t.data?.type === "DISCORD_STORAGE_ACCESS_PROBE" &&
                                                          l(!0 === t.data.cookiesWork);
                                                  }
                                                  ((r.hidden = !0), (r.src = L(e, "probe", t)));
                                                  let s = t.setTimeout(() => l(!0), 5e3);
                                                  (t.addEventListener("message", u), t.document.body.append(r));
                                              });
                                          } catch {
                                              l = !0;
                                          }
                                          (l && T(e), n && r({ origin: e, cookiesWork: l }));
                                      })(e),
                                      () => {
                                          n = !1;
                                      }
                                  );
                              }, [e, t]);
                              let s = l.useCallback(() => {
                                      null != e && T(e);
                                  }, [e]),
                                  o = null;
                              return (
                                  null == e || u ? (o = !0) : n?.origin === e && (o = n.cookiesWork),
                                  { cookiesWork: o, markCookiesWork: s }
                              );
                          })(n, t),
                          { popup: s, openPopup: o } = (function (e, t, n) {
                              let [r, u] = l.useState(null),
                                  s = l.useRef(null),
                                  o = null != e && r?.origin === e ? r.popup : "idle";
                              return (
                                  l.useEffect(() => {
                                      if (null != e)
                                          return (
                                              t.addEventListener("message", r),
                                              () => t.removeEventListener("message", r)
                                          );
                                      function r(t) {
                                          t.origin === e &&
                                              t.source === s.current &&
                                              t.data?.type === "DISCORD_STORAGE_ACCESS_CONTINUED" &&
                                              ((s.current = null), n());
                                      }
                                  }, [e, t, n]),
                                  l.useEffect(() => {
                                      if (null == e || "waiting" !== o) return;
                                      let n = t.setInterval(() => {
                                          (null == s.current || s.current.closed) && u({ origin: e, popup: "closed" });
                                      }, 500);
                                      return () => t.clearInterval(n);
                                  }, [e, o, t]),
                                  l.useEffect(
                                      () => () => {
                                          (s.current?.close(), (s.current = null));
                                      },
                                      [e],
                                  ),
                                  {
                                      popup: o,
                                      openPopup: function () {
                                          if (null != e) {
                                              let n, r;
                                              (s.current?.close(),
                                                  (n = Math.round(t.screenX + (t.outerWidth - 440) / 2)),
                                                  (r = Math.round(t.screenY + (t.outerHeight - 460) / 2)),
                                                  (s.current = t.open(
                                                      L(e, "continue", t),
                                                      "discord-embedded-app-storage-access",
                                                      `width=440,height=460,left=${n},top=${r}`,
                                                  )),
                                                  u({ origin: e, popup: null == s.current ? "blocked" : "waiting" }));
                                          }
                                      },
                                  }
                              );
                          })(!1 === r ? n : null, t, u);
                      return null == n || !0 === r ? _ : null == r ? k : { status: "needed", popup: s, openPopup: o };
                  })(t, b)
                : _),
        S = l.useCallback(
            (e) => {
                (h(!0), d?.(e));
            },
            [d],
        ),
        x = "needed" === v.status;
    if (
        (l.useEffect(() => {
            if (x && null != i) return (i(!0), () => i(!1));
        }, [x, i]),
        "needed" === v.status)
    )
        return (0, r.jsx)("div", {
            className: eE.Qf,
            children: (0, r.jsx)(w, { popup: v.popup, onOpenPopup: v.openPopup }),
        });
    let y = "ready" === v.status,
        A = u || "checking" === v.status;
    return (0, r.jsxs)("div", {
        className: eE.Qf,
        children: [
            E && y
                ? null
                : (0, r.jsx)("div", {
                      className: s()(eE.Qf, !0 !== n ? eE.SL : void 0, A ? eE.k$ : void 0, o),
                      children: A ? (0, r.jsx)(c.y, {}) : null,
                  }),
            (0, r.jsx)("div", {
                className: s()(eE.Qf, E ? void 0 : eE.Ar),
                inert: !E,
                children: y ? (0, r.jsx)(eb, { ...a, onLoad: S }) : null,
            }),
        ],
    });
}
