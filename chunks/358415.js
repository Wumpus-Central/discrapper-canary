(n.d(t, { oI: () => eb, cT: () => eh }), n(323874), n(14289), n(35956));
var r = n(477900),
    l = n(582128),
    u = n(503698),
    s = n.n(u),
    o = n(727522),
    a = n(134559),
    i = n(855986),
    c = n(289873),
    d = n(765548),
    f = n(477754),
    m = n(956518),
    p = n(559447),
    E = n(645131),
    h = n(296872);
let g = (0, i.UT)(E.A, {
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
    j = n(146587),
    A = n(919549);
function w(e) {
    let { popup: t, onOpenPopup: n } = e,
        l = (function (e) {
            switch (e) {
                case "idle":
                    return null;
                case "waiting":
                    return j.intl.string(j.t.HQciZk);
                case "closed":
                    return j.intl.string(j.t.FCbNa3);
                case "blocked":
                    return j.intl.string(j.t["3horqQ"]);
            }
        })(t);
    return (0, r.jsx)("div", {
        className: A.G,
        children: (0, r.jsxs)(v.B, {
            className: A.Q,
            direction: "vertical",
            align: "center",
            gap: 12,
            children: [
                (0, r.jsx)(S.D, { variant: "heading-lg/semibold", children: j.intl.string(j.t.WtSSb8) }),
                (0, r.jsx)(x.E, {
                    variant: "body-md/normal",
                    color: "text-muted",
                    children: j.intl.string(j.t.Jecn0l),
                }),
                (0, r.jsx)(y.$, {
                    variant: "primary",
                    text: (function (e) {
                        switch (e) {
                            case "idle":
                                return j.intl.string(j.t.JR4xVI);
                            case "waiting":
                                return j.intl.string(j.t["4we2oA"]);
                            case "closed":
                            case "blocked":
                                return j.intl.string(j.t["+AbHxM"]);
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
    C = new Set();
function L(e) {
    if (!N.has(e)) for (let t of (N.add(e), C)) t();
}
function M(e) {
    return (
        C.add(e),
        () => {
            C.delete(e);
        }
    );
}
function _(e, t, n) {
    return `${e}/.discord/storage-access/${t}?host=${encodeURIComponent(n.location.origin)}`;
}
let T = { status: "ready" },
    k = { status: "checking" };
var P = n(731640),
    U = n(182025),
    $ = n(267102),
    D = n(440454),
    F = n(484697),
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
let Z = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]),
    q = (0, Y.debounce)((e) => {
        setTimeout(() => {
            e.current?.focus();
        }, 0);
    }, 50),
    z = ["allow-pointer-lock", "allow-scripts", "allow-same-origin", "allow-forms"];
var ee = n(333007),
    et = n(866665),
    en = n(955418),
    er = n(533550);
function el(e) {
    let { iframeId: t } = e,
        n = l.useSyncExternalStore(en.SV, en.NO);
    if ((l.useEffect(() => () => (0, en.ny)(t), [t]), null == n || n.iframeId !== t)) return null;
    let u = (0, F.fl)(t);
    return null == u ? null : ee.createPortal((0, r.jsx)(eu, { tooltip: n, iframe: u }), u.ownerDocument.body);
}
function eu(e) {
    let { tooltip: t, iframe: n } = e,
        [, u] = l.useReducer((e) => e + 1, 0);
    l.useLayoutEffect(() => {
        u();
    }, []);
    let s = n.getBoundingClientRect(),
        o = s.left + Math.min(Math.max(t.x, 0), s.width),
        a = s.top + Math.min(Math.max(t.y, 0), s.height);
    return (0, r.jsx)(et.m, {
        text: t.text,
        keyboardShortcut: t.shortcut,
        position: t.position ?? "top",
        align: t.align ?? "center",
        forceOpen: !0,
        positionKey: `${o},${a}`,
        children: (0, r.jsx)("span", { className: er.Y, style: { left: o, top: a } }),
    });
}
var es = n(673953),
    eo = n(342296),
    ea = n(777977),
    ei = n(504115);
function ec(e) {
    let { iframeId: t } = e,
        n = l.useSyncExternalStore(ea.$P, ea.Eh);
    if ((l.useEffect(() => () => (0, ea.OR)(t), [t]), null == n || n.iframeId !== t)) return null;
    let u = (0, F.fl)(t);
    return null == u ? null : ee.createPortal((0, r.jsx)(ed, { popout: n, iframe: u }), u.ownerDocument.body);
}
function ed(e) {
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
        a = o.left + Math.min(Math.max(t.x, 0), o.width),
        i = o.top + Math.min(Math.max(t.y, 0), o.height);
    return (0, r.jsx)(eo.A, {
        userId: t.userId,
        guildId: t.guildId,
        channelId: t.channelId,
        targetElementRef: u,
        shouldShow: !0,
        position: "right",
        align: "top",
        appContext: (0, es.cH)(n),
        positionKey: `${a},${i}`,
        clickTrap: !0,
        onRequestClose: () => (0, ea.OR)(t.iframeId),
        children: () => (0, r.jsx)("span", { ref: u, className: ei.Y, style: { left: a, top: i } }),
    });
}
var ef = n(809685),
    em = n(429582),
    ep = n(698398);
let eE = "autoplay; encrypted-media",
    eh = { background: "transparent", colorScheme: "normal" };
function eg(e) {
    let {
            url: t,
            className: n,
            style: u,
            shouldRefocus: s,
            queryParams: c,
            allowPopups: p = !1,
            referrerPolicy: E = "origin",
            onLoad: v,
            onIframeMount: S,
            onIframeUnmount: x,
            onGuestReload: y,
            contextSource: j,
            nativeView: A = !1,
        } = e,
        w = (0, Q.xi)({}),
        R = (0, o.useMemoOne)(() => (0, b.A)(), [t]),
        I = l.useRef(null),
        [O, N] = l.useState(!1),
        C = G.useConfig({ location: "EmbedIFrame" }).enabled ? 2 : 1,
        L = A && !O && (0, em.H9)(C),
        M = (function (e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : window,
                r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : t,
                u = (0, i.bG)([J.Ay], () => J.Ay.keyboardModeEnabled),
                s = (function () {
                    let e = (0, B.re)(
                            (e) =>
                                !Object.entries(e).every((e) => {
                                    let [t, n] = e;
                                    return 0 === n.length;
                                }),
                        ),
                        t = (0, i.bG)([K.A], () => K.A.isOpen()),
                        n = (0, i.bG)([X.A], () => X.A.hasLayers()),
                        [r, u] = l.useState(!1),
                        s = (0, $.aL)();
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
                [o, a] = l.useState(!1),
                c = (0, $.aL)();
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
                        l = s;
                    function a(t) {
                        let n = t.relatedTarget;
                        setTimeout(() => {
                            (null != n && ("BUTTON" !== n.tagName || n.hasAttribute("aria-expanded"))) || l || q(e);
                        }, 100);
                    }
                    r?.addEventListener("focusout", a);
                    let { activeElement: i } = n.document;
                    return (
                        i?.tagName === "IFRAME" ||
                            (null != i &&
                                "isContentEditable" in i &&
                                (i.isContentEditable ||
                                    "textbox" === i.getAttribute("role") ||
                                    "TEXTAREA" === i.tagName ||
                                    ("INPUT" === i.tagName && !Z.has(i.type)))) ||
                            l ||
                            r?.focus(),
                        () => {
                            (r?.removeEventListener("focusout", a), (l = !0));
                        }
                    );
                }, [t, o, u, e, n, s]),
                a
            );
        })(I, s && !L, null == w ? window : w, s),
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
        T = "ready" === _.status ? (_.policy.thirdPartyFrames ? void 0 : "object-src 'none'") : void 0,
        k = { ...c, frame_id: R, platform: a.v.DESKTOP, discord_shim: `${C}` },
        Y = null != t ? `${t}?${new URLSearchParams(k)}` : null,
        ee = (function (e) {
            let { allowPopups: t } = e,
                n = z;
            return (t && (n = [...z, "allow-popups", "allow-popups-to-escape-sandbox"]), n.join(" "));
        })({ allowPopups: p }),
        [et, er] = l.useState(!1),
        eu = (0, i.bG)([H.A], () => H.A.theme),
        es = { ...u };
    null == es.colorScheme && (es.colorScheme = eu === V.NJ8.LIGHT ? "light" : "dark");
    let eo = l.useRef(null);
    function ei(e) {
        ((0, P.Ww)(R)?.event({ step: U.aY.IFRAME_LOAD }),
            eo.current === R && ((0, en.ny)(R), (0, ef.ir)(R), (0, ea.OR)(R), y?.(R)),
            (eo.current = R),
            null != e.contentWindow && e.contentWindow.postMessage([D.A.HELLO, k], t ?? ""),
            M(!0),
            v?.(e));
    }
    let ed = l.useRef(null),
        { colorScheme: ep } = es,
        eh = (0, d.A)(() =>
            null != Y ? { src: Y, sandbox: ee, allow: eE, referrerPolicy: E, colorScheme: ep, csp: T } : null,
        ),
        eg = (0, d.A)(ei),
        eb = (0, d.A)(() => {
            j.type === f.f.FRAME &&
                null != Y &&
                (0, P.zN)(j.frameId)?.event({ step: U.aY.IFRAME_CREATED, iframeId: R, url: Y });
        }),
        ev = l.useCallback(
            (e) => {
                if (((I.current = e), null == e)) {
                    (ed.current?.destroy(), (ed.current = null), (0, F.$9)(R));
                    return;
                }
                let t = eh();
                (L &&
                    null != t &&
                    ((ed.current = (0, em.xW)(
                        e,
                        R,
                        t,
                        () => eg(e),
                        () => N(!0),
                    )),
                    null == ed.current && N(!0)),
                    (0, F.M7)(R, e),
                    null != e.contentWindow && (0, F.Yt)(e.contentWindow, R),
                    eb());
            },
            [R, L, eh, eg, eb],
        );
    return (l.useEffect(() => () => (0, ef.ir)(R), [R]),
    !(function (e, t) {
        let {
                onIframeMount: n,
                onIframeUnmount: r,
                isNewIframe: u = !0,
                isIframeRetiring: s = !0,
                contextSource: o,
            } = t,
            a = l.useRef(n),
            i = l.useRef(r),
            c = l.useRef(u),
            d = l.useRef(s),
            f = l.useRef(o);
        (l.useEffect(() => {
            ((a.current = n), (i.current = r), (c.current = u), (d.current = s), (f.current = o));
        }),
            l.useEffect(
                () => (
                    c.current &&
                        (W._.dispatch(V.jej.IFRAME_MOUNT, { id: e, data: { contextSource: f.current } }),
                        a.current?.(e)),
                    () => {
                        d.current && (W._.dispatch(V.jej.IFRAME_UNMOUNT, { id: e }), i.current?.(e));
                    }
                ),
                [e],
            ));
    })(R, { onIframeMount: S, onIframeUnmount: x, contextSource: (0, o.useMemoOne)(() => j, [t]) }),
    l.useEffect(() => {
        function e(e) {
            let { resizing: t } = e;
            er(t);
        }
        return (
            W._.subscribe(V.jej.MANUAL_IFRAME_RESIZING, e),
            () => {
                W._.unsubscribe(V.jej.MANUAL_IFRAME_RESIZING, e);
            }
        );
    }, []),
    l.useEffect(() => {
        ed.current?.setInputSuspended(et);
    }, [et, ev]),
    l.useEffect(() => {
        null != ep && ed.current?.setColorScheme(ep);
    }, [ep, ev]),
    et && (es.pointerEvents = "none"),
    "loading" === _.status || "failed" === _.status)
        ? null
        : null != Y
          ? (0, r.jsxs)(r.Fragment, {
                children: [
                    L
                        ? (0, r.jsx)(
                              "iframe",
                              {
                                  ref: ev,
                                  style: { ...es, colorScheme: "normal", pointerEvents: "none" },
                                  sandbox: "",
                                  className: n,
                              },
                              "native-view",
                          )
                        : (0, r.jsx)(
                              "iframe",
                              {
                                  ref: ev,
                                  csp: T,
                                  style: es,
                                  allow: eE,
                                  referrerPolicy: E,
                                  onLoad: (e) => ei(e.currentTarget),
                                  sandbox: ee,
                                  className: n,
                                  src: Y,
                              },
                              "page",
                          ),
                    (0, r.jsx)(el, { iframeId: R }),
                    (0, r.jsx)(ec, { iframeId: R }),
                ],
            })
          : null;
}
function eb(e) {
    var t;
    let {
            transparentWhileLoading: n = !1,
            spinnerWhileLoading: u = !1,
            placeholderClassName: o,
            onWaitingOnUserChange: a,
            ...i
        } = e,
        { onLoad: d, contextSource: p } = i,
        [E, h] = l.useState(!1),
        g = E && p.type === f.f.FRAME ? p.frameId : null,
        b = (0, $._o)();
    l.useLayoutEffect(() => {
        null != g && (0, P.zN)(g)?.event({ step: U.aY.FRAME_SHOWN, view: b });
    }, [g, b]);
    let v =
            ((t = i.url),
            (0, O.nr)()
                ? (function (e, t) {
                      let n =
                              I.useConfig({ location: "useEmbeddedAppStorageAccess" }).enabled && null != e
                                  ? (0, m.S)(e)
                                  : null,
                          { cookiesWork: r, markCookiesWork: u } = (function (e, t) {
                              let [n, r] = l.useState(null),
                                  u = l.useSyncExternalStore(M, () => null != e && N.has(e));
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
                                                  ((r.hidden = !0), (r.src = _(e, "probe", t)));
                                                  let s = t.setTimeout(() => l(!0), 5e3);
                                                  (t.addEventListener("message", u), t.document.body.append(r));
                                              });
                                          } catch {
                                              l = !0;
                                          }
                                          (l && L(e), n && r({ origin: e, cookiesWork: l }));
                                      })(e),
                                      () => {
                                          n = !1;
                                      }
                                  );
                              }, [e, t]);
                              let s = l.useCallback(() => {
                                      null != e && L(e);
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
                                                      _(e, "continue", t),
                                                      "discord-embedded-app-storage-access",
                                                      `width=440,height=460,left=${n},top=${r}`,
                                                  )),
                                                  u({ origin: e, popup: null == s.current ? "blocked" : "waiting" }));
                                          }
                                      },
                                  }
                              );
                          })(!1 === r ? n : null, t, u);
                      return null == n || !0 === r ? T : null == r ? k : { status: "needed", popup: s, openPopup: o };
                  })(t, b)
                : T),
        S = l.useCallback(
            (e) => {
                (h(!0), d?.(e));
            },
            [d],
        ),
        x = "needed" === v.status;
    if (
        (l.useEffect(() => {
            if (x && null != a) return (a(!0), () => a(!1));
        }, [x, a]),
        "needed" === v.status)
    )
        return (0, r.jsx)("div", {
            className: ep.Qf,
            children: (0, r.jsx)(w, { popup: v.popup, onOpenPopup: v.openPopup }),
        });
    let y = "ready" === v.status,
        j = u || "checking" === v.status;
    return (0, r.jsxs)("div", {
        className: ep.Qf,
        children: [
            E && y
                ? null
                : (0, r.jsx)("div", {
                      className: s()(ep.Qf, !0 !== n ? ep.SL : void 0, j ? ep.k$ : void 0, o),
                      children: j ? (0, r.jsx)(c.y, {}) : null,
                  }),
            (0, r.jsx)("div", {
                className: s()(ep.Qf, E ? void 0 : ep.Ar),
                children: y ? (0, r.jsx)(eg, { ...i, onLoad: S }) : null,
            }),
        ],
    });
}
