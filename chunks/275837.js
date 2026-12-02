r.d(t, { y: () => C });
var n = r(871776),
    i = r(494112),
    a = r(862615),
    o = r(518206),
    s = r(912295),
    l = r(478793),
    u = r(485160),
    c = r(701769),
    d = r(67551),
    f = r(503372),
    p = r(652664),
    h = r(681212),
    m = r(512597),
    g = r(376541),
    y = r(677654),
    v = r(62998),
    b = r(582128),
    w = r(811390);
function _(e, t) {
    let r = (0, b.useRef)(!0),
        n = (0, b.useRef)(null);
    ((0, w.N)(
        () => (
            (r.current = !0),
            () => {
                r.current = !1;
            }
        ),
        [],
    ),
        (0, w.N)(() => {
            (r.current ? (r.current = !1) : (!n.current || t.some((e, t) => !Object.is(e, n[t]))) && e(),
                (n.current = t));
        }, t));
}
var E = r(333007);
function C(e) {
    let t,
        {
            selectionManager: r,
            keyboardDelegate: w,
            ref: C,
            autoFocus: x = !1,
            shouldFocusWrap: T = !1,
            disallowEmptySelection: S = !1,
            disallowSelectAll: P = !1,
            escapeKeyBehavior: M = "clearSelection",
            selectOnFocus: k = "replace" === r.selectionBehavior,
            disallowTypeAhead: A = !1,
            shouldUseVirtualFocus: R,
            allowsTabNavigation: O = !1,
            scrollRef: I = C,
            linkBehavior: D = "action",
            UNSTABLE_focusOnEntry: N,
        } = e,
        { direction: L } = (0, y.Y)(),
        F = (0, v.rd)(),
        j = (e, t, n) => {
            if (null != t) {
                if (r.isLink(t) && "selection" === D && k && !(0, u.N9)(e)) {
                    (0, E.flushSync)(() => {
                        r.setFocusedKey(t, n);
                    });
                    let i = (0, u.au)(C, t),
                        a = r.getItemProps(t);
                    return !!i && void F.open(i, e, a.href, a.routerOptions);
                }
                if ((r.setFocusedKey(t, n), r.isLink(t) && "override" === D)) return !1;
                if (e.shiftKey && "multiple" === r.selectionMode) return void r.extendSelection(t);
                if (k && !(0, u.N9)(e)) return void r.replaceSelection(t);
            }
            return !1;
        },
        B = (e, t) => ({
            [(0, d.cX)() ? e + "+Shift+Alt" : e + "+Shift+Control"]: t,
            [e + "+Shift"]: t,
            [(0, d.cX)() ? e + "+Alt" : e + "+Control"]: t,
            [e]: t,
        }),
        { keyboardProps: $ } = (0, g.d)({
            shortcuts: {
                ...B("ArrowDown", (e) => {
                    if (w.getKeyBelow) {
                        let t = null != r.focusedKey ? w.getKeyBelow?.(r.focusedKey) : w.getFirstKey?.();
                        if ((null == t && T && (t = w.getFirstKey?.(r.focusedKey)), null != t)) return void j(e, t);
                    }
                    return !1;
                }),
                ...B("ArrowUp", (e) => {
                    if (w.getKeyAbove) {
                        let t = null != r.focusedKey ? w.getKeyAbove?.(r.focusedKey) : w.getLastKey?.();
                        if ((null == t && T && (t = w.getLastKey?.(r.focusedKey)), null != t)) return void j(e, t);
                    }
                    return !1;
                }),
                ...B("ArrowLeft", (e) => {
                    if (w.getKeyLeftOf) {
                        let t = null != r.focusedKey ? w.getKeyLeftOf?.(r.focusedKey) : w.getFirstKey?.();
                        if (
                            (null == t &&
                                T &&
                                (t = "rtl" === L ? w.getFirstKey?.(r.focusedKey) : w.getLastKey?.(r.focusedKey)),
                            null != t)
                        )
                            return void j(e, t, "rtl" === L ? "first" : "last");
                    }
                    return !1;
                }),
                ...B("ArrowRight", (e) => {
                    if (w.getKeyRightOf) {
                        let t = null != r.focusedKey ? w.getKeyRightOf?.(r.focusedKey) : w.getFirstKey?.();
                        if (
                            (null == t &&
                                T &&
                                (t = "rtl" === L ? w.getLastKey?.(r.focusedKey) : w.getFirstKey?.(r.focusedKey)),
                            null != t)
                        )
                            return void j(e, t, "rtl" === L ? "last" : "first");
                    }
                    return !1;
                }),
                ...B("PageDown", (e) => {
                    if (w.getKeyPageBelow && null != r.focusedKey) {
                        let t = w.getKeyPageBelow(r.focusedKey);
                        if (null != t) return j(e, t);
                    }
                    return !1;
                }),
                ...B("PageUp", (e) => {
                    if (w.getKeyPageAbove && null != r.focusedKey) {
                        let t = w.getKeyPageAbove(r.focusedKey);
                        if (null != t) return j(e, t);
                    }
                    return !1;
                }),
            },
            allowRepeats: !0,
        }),
        { keyboardProps: U } = (0, g.d)({
            shortcuts: {
                ...B("Home", (e) => {
                    if (w.getFirstKey) {
                        if (null === r.focusedKey && e.shiftKey) return !1;
                        let t = w.getFirstKey(r.focusedKey, (0, c.B)(e));
                        if ((r.setFocusedKey(t), null != t)) {
                            if ((0, c.B)(e) && e.shiftKey && "multiple" === r.selectionMode)
                                return void r.extendSelection(t);
                            else if (k) return void r.replaceSelection(t);
                        }
                    }
                    return !1;
                }),
                ...B("End", (e) => {
                    if (w.getLastKey) {
                        if (null === r.focusedKey && e.shiftKey) return !1;
                        let t = w.getLastKey(r.focusedKey, (0, c.B)(e));
                        if ((r.setFocusedKey(t), null != t)) {
                            if ((0, c.B)(e) && e.shiftKey && "multiple" === r.selectionMode)
                                return void r.extendSelection(t);
                            else if (k) return void r.replaceSelection(t);
                        }
                    }
                    return !1;
                }),
                "Mod+A": () => "multiple" === r.selectionMode && !0 !== P && void r.selectAll(),
                Escape: () => "clearSelection" === M && !S && 0 !== r.selectedKeys.size && void r.clearSelection(),
                Tab: () => {
                    if (!O && C.current) {
                        let e,
                            t,
                            r = (0, s.N$)(C.current, { tabbable: !0 });
                        do (t = r.lastChild()) && (e = t);
                        while (t);
                        let n = (0, o.bq)();
                        e && (!(0, o.ae)(e) || (n && !(0, f.A)(n))) && (0, a.e)(e);
                    }
                    return { shouldContinuePropagation: !0, shouldPreventDefault: !1 };
                },
                "Tab+Shift": () => (
                    !O && C.current && C.current.focus(),
                    { shouldContinuePropagation: !0, shouldPreventDefault: !1 }
                ),
            },
        }),
        W = (0, b.useRef)({ top: 0, left: 0 });
    (0, m._)(I, "scroll", () => {
        W.current = { top: I.current?.scrollTop ?? 0, left: I.current?.scrollLeft ?? 0 };
    });
    let V = (0, b.useRef)(!1);
    (0, m._)(
        C,
        "react-aria-focus",
        R
            ? (e) => {
                  let { detail: t } = e;
                  (e.stopPropagation(), r.setFocused(!0), t?.focusStrategy === "first" && (V.current = !0));
              }
            : void 0,
    );
    let H = w.getFirstKey?.() ?? null;
    (_(() => {
        if (V.current)
            if (null == H) {
                let e = (0, o.bq)();
                ((0, n.vX)(C.current), (0, n.Ig)(e, null), r.collection.size > 0 && (V.current = !1));
            } else (r.setFocusedKey(H), (V.current = !1));
    }, [H, r.collection.size]),
        _(() => {
            r.collection.size > 0 && (V.current = !1);
        }, [r.focusedKey]),
        (0, m._)(
            C,
            "react-aria-clear-focus",
            R
                ? (e) => {
                      (e.stopPropagation(), r.setFocused(!1), e.detail?.clearFocusKey && r.setFocusedKey(null));
                  }
                : void 0,
        ));
    let z = (0, b.useRef)(x),
        K = (0, b.useRef)(!1);
    (0, b.useEffect)(() => {
        if (z.current) {
            let e = null;
            ("first" === x && (e = w.getFirstKey?.() ?? null), "last" === x && (e = w.getLastKey?.() ?? null));
            let t = r.selectedKeys;
            if (t.size) {
                for (let n of t)
                    if (r.canSelectItem(n)) {
                        e = n;
                        break;
                    }
            }
            (r.setFocused(!0),
                r.setFocusedKey(e),
                null == e && !R && C.current && (0, i.l)(C.current),
                r.collection.size > 0 && ((z.current = !1), (K.current = !0)));
        }
    });
    let Y = (0, b.useRef)(r.focusedKey),
        G = (0, b.useRef)(null);
    ((0, b.useEffect)(() => {
        if (
            r.isFocused &&
            null != r.focusedKey &&
            (r.focusedKey !== Y.current || K.current) &&
            I.current &&
            C.current
        ) {
            let e = (0, l.ME)(),
                t = (0, u.au)(C, r.focusedKey);
            if (!(t instanceof HTMLElement)) return;
            ("keyboard" === e || K.current) &&
                (G.current && cancelAnimationFrame(G.current),
                (G.current = requestAnimationFrame(() => {
                    I.current &&
                        ((0, h.R)(I.current, t), "virtual" !== e && (0, h.o)(t, { containingElement: C.current }));
                })));
        }
        (!R && r.isFocused && null == r.focusedKey && null != Y.current && C.current && (0, i.l)(C.current),
            (Y.current = r.focusedKey),
            (K.current = !1));
    }),
        (0, b.useEffect)(
            () => () => {
                G.current && cancelAnimationFrame(G.current);
            },
            [],
        ),
        (0, m._)(C, "react-aria-focus-scope-restore", (e) => {
            (e.preventDefault(), r.setFocused(!0));
        }));
    let q = {
            ...(0, p.v)(U, $),
            onFocus: (e) => {
                if (r.isFocused) {
                    (0, o.sD)(e.currentTarget, (0, o.wt)(e)) || r.setFocused(!1);
                    return;
                }
                if (!(0, o.sD)(e.currentTarget, (0, o.wt)(e))) return;
                let t = (0, l.ME)();
                r.setFocused(!0);
                let n = (e) => {
                    null != e && (r.setFocusedKey(e), k && !r.isSelected(e) && r.replaceSelection(e));
                };
                if (N && ("keyboard" === t || "virtual" === t)) n("first" === N ? w.getFirstKey?.() : w.getLastKey?.());
                else if (null == r.focusedKey) {
                    let t = e.relatedTarget;
                    t && e.currentTarget.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING
                        ? n(r.lastSelectedKey ?? w.getLastKey?.())
                        : n(r.firstSelectedKey ?? w.getFirstKey?.());
                } else I.current && ((I.current.scrollTop = W.current.top), (I.current.scrollLeft = W.current.left));
                if (null != r.focusedKey && I.current) {
                    let e = (0, u.au)(C, r.focusedKey);
                    e instanceof HTMLElement &&
                        ((0, o.ae)(e) || R || (0, a.e)(e),
                        ("keyboard" === t || (N && "virtual" === t)) && (0, h.o)(e, { containingElement: C.current }));
                }
            },
            onBlur: (e) => {
                (0, o.sD)(e.currentTarget, e.relatedTarget) || r.setFocused(!1);
            },
            onMouseDown(e) {
                I.current === (0, o.wt)(e) && e.preventDefault();
            },
        },
        { typeSelectProps: X } = (function (e) {
            let { keyboardDelegate: t, selectionManager: r, onTypeSelect: n } = e,
                i = (0, b.useRef)({ search: "", timeout: void 0 });
            return (
                (0, b.useEffect)(() => {
                    let e = i.current.timeout;
                    return () => {
                        clearTimeout(e);
                    };
                }, [i]),
                {
                    typeSelectProps: {
                        onKeyDownCapture: t.getKeyForSearch
                            ? (e) => {
                                  if (i.current.search.length > 0 && " " === e.key) {
                                      if (
                                          (e.preventDefault(),
                                          ("continuePropagation" in e &&
                                              (!("continuePropagation" in e) || e.isPropagationStopped())) ||
                                              e.stopPropagation(),
                                          (i.current.search += " "),
                                          null != t.getKeyForSearch)
                                      ) {
                                          let e = t.getKeyForSearch(i.current.search, r.focusedKey);
                                          (null == e && (e = t.getKeyForSearch(i.current.search)),
                                              null != e && (r.setFocusedKey(e), n && n(e)));
                                      }
                                      (clearTimeout(i.current.timeout),
                                          (i.current.timeout = setTimeout(() => {
                                              i.current.search = "";
                                          }, 1e3)));
                                  }
                              }
                            : void 0,
                        onKeyDown: t.getKeyForSearch
                            ? (e) => {
                                  var a;
                                  let s = 1 !== (a = e.key).length && /^[A-Z]/i.test(a) ? "" : a;
                                  if (
                                      s &&
                                      !e.ctrlKey &&
                                      !e.metaKey &&
                                      !e.altKey &&
                                      (0, o.sD)(e.currentTarget, (0, o.wt)(e)) &&
                                      (0 !== i.current.search.length || " " !== s)
                                  ) {
                                      if (((i.current.search += s), null != t.getKeyForSearch)) {
                                          let a = t.getKeyForSearch(i.current.search, r.focusedKey);
                                          if ((null == a && (a = t.getKeyForSearch(i.current.search)), null != a))
                                              (r.setFocusedKey(a),
                                                  n && n(a),
                                                  e.preventDefault(),
                                                  "continuePropagation" in e || e.stopPropagation());
                                          else {
                                              ((i.current.search = ""),
                                                  clearTimeout(i.current.timeout),
                                                  (i.current.timeout = void 0));
                                              return;
                                          }
                                      }
                                      (clearTimeout(i.current.timeout),
                                          (i.current.timeout = setTimeout(() => {
                                              i.current.search = "";
                                          }, 1e3)));
                                  }
                              }
                            : void 0,
                    },
                }
            );
        })({ keyboardDelegate: w, selectionManager: r });
    (A || (q = (0, p.v)(X, q)), R || (t = null == r.focusedKey ? 0 : -1));
    let J = (0, u.j5)(r.collection);
    return { collectionProps: (0, p.v)(q, { tabIndex: t, "data-collection": J }) };
}
