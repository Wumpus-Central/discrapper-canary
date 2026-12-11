r.d(t, { y: () => x });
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
    h = r(652664),
    p = r(681212),
    m = r(512597),
    g = r(376541),
    y = r(677654),
    v = r(62998),
    b = r(582128),
    _ = r(811390);
function w(e, t) {
    let r = (0, b.useRef)(!0),
        n = (0, b.useRef)(null);
    ((0, _.N)(
        () => (
            (r.current = !0),
            () => {
                r.current = !1;
            }
        ),
        [],
    ),
        (0, _.N)(() => {
            (r.current ? (r.current = !1) : (!n.current || t.some((e, t) => !Object.is(e, n[t]))) && e(),
                (n.current = t));
        }, t));
}
var E = r(333007);
function x(e) {
    let t,
        {
            selectionManager: r,
            keyboardDelegate: _,
            ref: x,
            autoFocus: T = !1,
            shouldFocusWrap: C = !1,
            disallowEmptySelection: P = !1,
            disallowSelectAll: S = !1,
            escapeKeyBehavior: k = "clearSelection",
            selectOnFocus: A = "replace" === r.selectionBehavior,
            disallowTypeAhead: M = !1,
            shouldUseVirtualFocus: R,
            allowsTabNavigation: O = !1,
            scrollRef: I = x,
            linkBehavior: D = "action",
            UNSTABLE_focusOnEntry: L,
        } = e,
        { direction: N } = (0, y.Y)(),
        F = (0, v.rd)(),
        j = (e, t, n) => {
            if (null != t) {
                if (r.isLink(t) && "selection" === D && A && !(0, u.N9)(e)) {
                    (0, E.flushSync)(() => {
                        r.setFocusedKey(t, n);
                    });
                    let i = (0, u.au)(x, t),
                        a = r.getItemProps(t);
                    return !!i && void F.open(i, e, a.href, a.routerOptions);
                }
                if ((r.setFocusedKey(t, n), r.isLink(t) && "override" === D)) return !1;
                if (e.shiftKey && "multiple" === r.selectionMode) return void r.extendSelection(t);
                if (A && !(0, u.N9)(e)) return void r.replaceSelection(t);
            }
            return !1;
        },
        V = (e, t) => ({
            [(0, d.cX)() ? e + "+Shift+Alt" : e + "+Shift+Control"]: t,
            [e + "+Shift"]: t,
            [(0, d.cX)() ? e + "+Alt" : e + "+Control"]: t,
            [e]: t,
        }),
        { keyboardProps: B } = (0, g.d)({
            shortcuts: {
                ...V("ArrowDown", (e) => {
                    if (_.getKeyBelow) {
                        let t = null != r.focusedKey ? _.getKeyBelow?.(r.focusedKey) : _.getFirstKey?.();
                        if ((null == t && C && (t = _.getFirstKey?.(r.focusedKey)), null != t)) return void j(e, t);
                    }
                    return !1;
                }),
                ...V("ArrowUp", (e) => {
                    if (_.getKeyAbove) {
                        let t = null != r.focusedKey ? _.getKeyAbove?.(r.focusedKey) : _.getLastKey?.();
                        if ((null == t && C && (t = _.getLastKey?.(r.focusedKey)), null != t)) return void j(e, t);
                    }
                    return !1;
                }),
                ...V("ArrowLeft", (e) => {
                    if (_.getKeyLeftOf) {
                        let t = null != r.focusedKey ? _.getKeyLeftOf?.(r.focusedKey) : _.getFirstKey?.();
                        if (
                            (null == t &&
                                C &&
                                (t = "rtl" === N ? _.getFirstKey?.(r.focusedKey) : _.getLastKey?.(r.focusedKey)),
                            null != t)
                        )
                            return void j(e, t, "rtl" === N ? "first" : "last");
                    }
                    return !1;
                }),
                ...V("ArrowRight", (e) => {
                    if (_.getKeyRightOf) {
                        let t = null != r.focusedKey ? _.getKeyRightOf?.(r.focusedKey) : _.getFirstKey?.();
                        if (
                            (null == t &&
                                C &&
                                (t = "rtl" === N ? _.getLastKey?.(r.focusedKey) : _.getFirstKey?.(r.focusedKey)),
                            null != t)
                        )
                            return void j(e, t, "rtl" === N ? "last" : "first");
                    }
                    return !1;
                }),
                ...V("PageDown", (e) => {
                    if (_.getKeyPageBelow && null != r.focusedKey) {
                        let t = _.getKeyPageBelow(r.focusedKey);
                        if (null != t) return j(e, t);
                    }
                    return !1;
                }),
                ...V("PageUp", (e) => {
                    if (_.getKeyPageAbove && null != r.focusedKey) {
                        let t = _.getKeyPageAbove(r.focusedKey);
                        if (null != t) return j(e, t);
                    }
                    return !1;
                }),
            },
            allowRepeats: !0,
        }),
        { keyboardProps: U } = (0, g.d)({
            shortcuts: {
                ...V("Home", (e) => {
                    if (_.getFirstKey) {
                        if (null === r.focusedKey && e.shiftKey) return !1;
                        let t = _.getFirstKey(r.focusedKey, (0, c.B)(e));
                        if ((r.setFocusedKey(t), null != t)) {
                            if ((0, c.B)(e) && e.shiftKey && "multiple" === r.selectionMode)
                                return void r.extendSelection(t);
                            else if (A) return void r.replaceSelection(t);
                        }
                    }
                    return !1;
                }),
                ...V("End", (e) => {
                    if (_.getLastKey) {
                        if (null === r.focusedKey && e.shiftKey) return !1;
                        let t = _.getLastKey(r.focusedKey, (0, c.B)(e));
                        if ((r.setFocusedKey(t), null != t)) {
                            if ((0, c.B)(e) && e.shiftKey && "multiple" === r.selectionMode)
                                return void r.extendSelection(t);
                            else if (A) return void r.replaceSelection(t);
                        }
                    }
                    return !1;
                }),
                "Mod+A": () => "multiple" === r.selectionMode && !0 !== S && void r.selectAll(),
                Escape: () => "clearSelection" === k && !P && 0 !== r.selectedKeys.size && void r.clearSelection(),
                Tab: () => {
                    if (!O && x.current) {
                        let e,
                            t,
                            r = (0, s.N$)(x.current, { tabbable: !0 });
                        do (t = r.lastChild()) && (e = t);
                        while (t);
                        let n = (0, o.bq)();
                        e && (!(0, o.ae)(e) || (n && !(0, f.A)(n))) && (0, a.e)(e);
                    }
                    return { shouldContinuePropagation: !0, shouldPreventDefault: !1 };
                },
                "Tab+Shift": () => (
                    !O && x.current && x.current.focus(),
                    { shouldContinuePropagation: !0, shouldPreventDefault: !1 }
                ),
            },
        }),
        $ = (0, b.useRef)({ top: 0, left: 0 });
    (0, m._)(I, "scroll", () => {
        $.current = { top: I.current?.scrollTop ?? 0, left: I.current?.scrollLeft ?? 0 };
    });
    let W = (0, b.useRef)(!1);
    (0, m._)(
        x,
        "react-aria-focus",
        R
            ? (e) => {
                  let { detail: t } = e;
                  (e.stopPropagation(), r.setFocused(!0), t?.focusStrategy === "first" && (W.current = !0));
              }
            : void 0,
    );
    let H = _.getFirstKey?.() ?? null;
    (w(() => {
        if (W.current)
            if (null == H) {
                let e = (0, o.bq)();
                ((0, n.vX)(x.current), (0, n.Ig)(e, null), r.collection.size > 0 && (W.current = !1));
            } else (r.setFocusedKey(H), (W.current = !1));
    }, [H, r.collection.size]),
        w(() => {
            r.collection.size > 0 && (W.current = !1);
        }, [r.focusedKey]),
        (0, m._)(
            x,
            "react-aria-clear-focus",
            R
                ? (e) => {
                      (e.stopPropagation(), r.setFocused(!1), e.detail?.clearFocusKey && r.setFocusedKey(null));
                  }
                : void 0,
        ));
    let z = (0, b.useRef)(T),
        K = (0, b.useRef)(!1);
    (0, b.useEffect)(() => {
        if (z.current) {
            let e = null;
            ("first" === T && (e = _.getFirstKey?.() ?? null), "last" === T && (e = _.getLastKey?.() ?? null));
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
                null == e && !R && x.current && (0, i.l)(x.current),
                r.collection.size > 0 && ((z.current = !1), (K.current = !0)));
        }
    });
    let G = (0, b.useRef)(r.focusedKey),
        Y = (0, b.useRef)(null);
    ((0, b.useEffect)(() => {
        if (
            r.isFocused &&
            null != r.focusedKey &&
            (r.focusedKey !== G.current || K.current) &&
            I.current &&
            x.current
        ) {
            let e = (0, l.ME)(),
                t = (0, u.au)(x, r.focusedKey);
            if (!(t instanceof HTMLElement)) return;
            ("keyboard" === e || K.current) &&
                (Y.current && cancelAnimationFrame(Y.current),
                (Y.current = requestAnimationFrame(() => {
                    I.current &&
                        ((0, p.R)(I.current, t), "virtual" !== e && (0, p.o)(t, { containingElement: x.current }));
                })));
        }
        (!R && r.isFocused && null == r.focusedKey && null != G.current && x.current && (0, i.l)(x.current),
            (G.current = r.focusedKey),
            (K.current = !1));
    }),
        (0, b.useEffect)(
            () => () => {
                Y.current && cancelAnimationFrame(Y.current);
            },
            [],
        ),
        (0, m._)(x, "react-aria-focus-scope-restore", (e) => {
            (e.preventDefault(), r.setFocused(!0));
        }));
    let q = {
            ...(0, h.v)(U, B),
            onFocus: (e) => {
                if (r.isFocused) {
                    (0, o.sD)(e.currentTarget, (0, o.wt)(e)) || r.setFocused(!1);
                    return;
                }
                if (!(0, o.sD)(e.currentTarget, (0, o.wt)(e))) return;
                let t = (0, l.ME)();
                r.setFocused(!0);
                let n = (e) => {
                    null != e && (r.setFocusedKey(e), A && !r.isSelected(e) && r.replaceSelection(e));
                };
                if (L && ("keyboard" === t || "virtual" === t)) n("first" === L ? _.getFirstKey?.() : _.getLastKey?.());
                else if (null == r.focusedKey) {
                    let t = e.relatedTarget;
                    t && e.currentTarget.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING
                        ? n(r.lastSelectedKey ?? _.getLastKey?.())
                        : n(r.firstSelectedKey ?? _.getFirstKey?.());
                } else I.current && ((I.current.scrollTop = $.current.top), (I.current.scrollLeft = $.current.left));
                if (null != r.focusedKey && I.current) {
                    let e = (0, u.au)(x, r.focusedKey);
                    e instanceof HTMLElement &&
                        ((0, o.ae)(e) || R || (0, a.e)(e),
                        ("keyboard" === t || (L && "virtual" === t)) && (0, p.o)(e, { containingElement: x.current }));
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
        })({ keyboardDelegate: _, selectionManager: r });
    (M || (q = (0, h.v)(X, q)), R || (t = null == r.focusedKey ? 0 : -1));
    let J = (0, u.j5)(r.collection);
    return { collectionProps: (0, h.v)(q, { tabIndex: t, "data-collection": J }) };
}
