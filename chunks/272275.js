r.d(t, { p: () => b });
var n = r(685485),
    i = r(494112),
    a = r(518206),
    o = r(485160),
    s = r(701769),
    l = r(503372),
    u = r(652664),
    c = r(871776),
    d = r(62998),
    f = r(845062),
    p = r(802649),
    h = r(862615),
    m = r(809297),
    g = r(23619),
    y = r(867085),
    v = r(582128);
function b(e) {
    let {
            id: t,
            selectionManager: r,
            key: b,
            ref: w,
            shouldSelectOnPressUp: _,
            shouldUseVirtualFocus: E,
            focus: C,
            isDisabled: x,
            onAction: T,
            allowsDifferentPressOrigin: S,
            linkBehavior: P = "action",
        } = e,
        M = (0, d.rd)();
    t = (0, p.Bi)(t);
    let k = (e) => {
        if ("keyboard" === e.pointerType && (0, o.N9)(e)) r.toggleSelection(b);
        else {
            if ("none" === r.selectionMode) return;
            if (r.isLink(b)) {
                if ("selection" === P && w.current) {
                    let t = r.getItemProps(b);
                    (M.open(w.current, e, t.href, t.routerOptions), r.setSelectedKeys(r.selectedKeys));
                    return;
                } else if ("override" === P || "none" === P) return;
            }
            "single" === r.selectionMode
                ? r.isSelected(b) && !r.disallowEmptySelection
                    ? r.toggleSelection(b)
                    : r.replaceSelection(b)
                : e && e.shiftKey
                  ? r.extendSelection(b)
                  : "toggle" === r.selectionBehavior ||
                      (e && ((0, s.B)(e) || "touch" === e.pointerType || "virtual" === e.pointerType))
                    ? r.toggleSelection(b)
                    : r.replaceSelection(b);
        }
    };
    ((0, v.useEffect)(() => {
        b === r.focusedKey &&
            r.isFocused &&
            (E ? (0, c.vX)(w.current) : C ? C() : (0, a.bq)() !== w.current && w.current && (0, i.l)(w.current));
    }, [w, b, r.focusedKey, r.childFocusStrategy, r.isFocused, E]),
        (x = x || r.isDisabled(b)));
    let A = {};
    (E || x
        ? x &&
          (A.onMouseDown = (e) => {
              e.preventDefault();
          })
        : (A = {
              tabIndex: b === r.focusedKey ? 0 : -1,
              onFocus(e) {
                  (0, a.wt)(e) === w.current && r.setFocusedKey(b);
              },
          }),
        (0, v.useEffect)(() => {
            x && r.focusedKey === b && r.setFocusedKey(null);
        }, [r, x, b]));
    let R = r.isLink(b) && "override" === P,
        O = T && "action" === e.UNSTABLE_itemBehavior,
        I = r.isLink(b) && "selection" !== P && "none" !== P,
        D = !x && r.canSelectItem(b) && !R && !O,
        N = (T || I) && !x,
        L = N && ("replace" === r.selectionBehavior ? !D : !D || r.isEmpty),
        F = N && D && "replace" === r.selectionBehavior,
        j = L || F,
        B = (0, v.useRef)(null),
        $ = j && D,
        U = (0, v.useRef)(!1),
        W = (0, v.useRef)(!1),
        V = r.getItemProps(b),
        H = (e) => {
            (T && (T(), w.current?.dispatchEvent(new CustomEvent("react-aria-item-action", { bubbles: !0 }))),
                I && w.current && M.open(w.current, e, V.href, V.routerOptions));
        },
        z = { ref: w };
    _
        ? ((z.onPressStart = (e) => {
              ((B.current = e.pointerType),
                  (U.current = $),
                  "keyboard" !== e.pointerType || (j && " " !== e.key) || k(e));
          }),
          S
              ? ((z.onPressUp = L
                    ? void 0
                    : (e) => {
                          "mouse" === e.pointerType && D && k(e);
                      }),
                (z.onPress = L
                    ? H
                    : (e) => {
                          "keyboard" !== e.pointerType && "mouse" !== e.pointerType && D && k(e);
                      }))
              : (z.onPress = (e) => {
                    L || (F && "mouse" !== e.pointerType)
                        ? ("keyboard" !== e.pointerType || "Enter" === e.key) && H(e)
                        : "keyboard" !== e.pointerType && D && k(e);
                }))
        : ((z.onPressStart = (e) => {
              ((B.current = e.pointerType),
                  (U.current = $),
                  (W.current = L),
                  !D ||
                      (("mouse" !== e.pointerType || L) && ("keyboard" !== e.pointerType || (N && " " !== e.key))) ||
                      k(e));
          }),
          (z.onPress = (e) => {
              ("touch" === e.pointerType ||
                  "pen" === e.pointerType ||
                  "virtual" === e.pointerType ||
                  ("keyboard" === e.pointerType && j && "Enter" === e.key) ||
                  ("mouse" === e.pointerType && W.current)) &&
                  (j ? H(e) : D && k(e));
          }));
    let K = (0, o.EG)(r.collection);
    if (
        ((A["data-collection"] = K),
        (A["data-key"] = b),
        (z.preventFocusOnPress = E),
        E &&
            (z = (0, u.v)(z, {
                onPressStart(e) {
                    "touch" !== e.pointerType && (r.setFocused(!0), r.setFocusedKey(b));
                },
                onPress(e) {
                    "touch" === e.pointerType && (r.setFocused(!0), r.setFocusedKey(b));
                },
            })),
        V)
    )
        for (let e of ["onPressStart", "onPressEnd", "onPressChange", "onPress", "onPressUp", "onClick"])
            V[e] && (z[e] = (0, n.c)(z[e], V[e]));
    let { pressProps: Y, isPressed: G } = (0, f.d)(z),
        q = F
            ? (e) => {
                  "mouse" === B.current && (e.stopPropagation(), e.preventDefault(), H(e));
              }
            : void 0,
        { longPressProps: X } = (function (e) {
            let {
                    isDisabled: t,
                    pointerType: r,
                    onLongPressStart: n,
                    onLongPressEnd: i,
                    onLongPress: a,
                    threshold: o = 500,
                    accessibilityDescription: s,
                } = e,
                l = (0, v.useRef)(void 0),
                { addGlobalListener: c, removeAllGlobalListeners: d } = (0, y.A)(),
                p = (e) => (r ? e.pointerType === r : "mouse" === e.pointerType || "touch" === e.pointerType),
                { pressProps: b } = (0, f.d)({
                    isDisabled: t,
                    onPressStart(e) {
                        (e.continuePropagation(),
                            p(e) &&
                                (n && n({ ...e, type: "longpressstart" }),
                                (l.current = setTimeout(() => {
                                    (e.target.dispatchEvent(new PointerEvent("pointercancel", { bubbles: !0 })),
                                        c(e.target, "click", (e) => e.preventDefault(), { once: !0 }),
                                        (0, m.TW)(e.target).activeElement !== e.target && (0, h.e)(e.target),
                                        a && a({ ...e, type: "longpress" }),
                                        (l.current = void 0));
                                }, o)),
                                "touch" === e.pointerType &&
                                    c(e.target, "contextmenu", (e) => e.preventDefault(), { once: !0 }),
                                c(
                                    (0, m.mD)(e.target),
                                    "pointerup",
                                    () => {
                                        setTimeout(() => {
                                            d();
                                        }, 100);
                                    },
                                    { once: !0 },
                                )));
                    },
                    onPressEnd(e) {
                        (l.current && clearTimeout(l.current), i && p(e) && i({ ...e, type: "longpressend" }));
                    },
                }),
                w = (0, g.I)(a && !t ? s : void 0);
            return { longPressProps: (0, u.v)(b, w) };
        })({
            isDisabled: !$,
            onLongPress(e) {
                "touch" === e.pointerType && (k(e), r.setSelectionBehavior("toggle"));
            },
        }),
        J =
            "none" !== P && r.isLink(b)
                ? (e) => {
                      d.Fe.isOpening || e.preventDefault();
                  }
                : void 0,
        Z = (0, u.v)(
            A,
            D || L || (E && !x) ? Y : {},
            $ ? X : {},
            {
                onDoubleClick: q,
                onDragStartCapture: (e) => {
                    "touch" === B.current && U.current && e.preventDefault();
                },
                onClick: J,
                id: t,
            },
            E ? { onMouseDown: (e) => e.preventDefault() } : void 0,
        ),
        Q = (e) => {
            let t = e;
            for (; t && t !== w.current;) {
                let e = t.getAttribute("data-collection");
                if (null != e) return e !== K;
                t = t.parentElement;
            }
            return (0, l.A)(e);
        },
        ee = Z.onPointerDown;
    Z.onPointerDown = (e) => {
        let t = (0, a.wt)(e);
        t && t !== w.current && Q(t) ? e.stopPropagation() : ee?.(e);
    };
    let et = Z.onMouseDown;
    return (
        (Z.onMouseDown = (e) => {
            let t = (0, a.wt)(e);
            t && t !== w.current && Q(t) ? e.stopPropagation() : et?.(e);
        }),
        {
            itemProps: Z,
            isPressed: G,
            isSelected: r.isSelected(b),
            isFocused: r.isFocused && r.focusedKey === b,
            isDisabled: x,
            allowsSelection: D,
            hasAction: j,
        }
    );
}
