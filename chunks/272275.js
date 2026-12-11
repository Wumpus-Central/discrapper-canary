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
    h = r(802649),
    p = r(862615),
    m = r(809297),
    g = r(23619),
    y = r(867085),
    v = r(582128);
function b(e) {
    let {
            id: t,
            selectionManager: r,
            key: b,
            ref: _,
            shouldSelectOnPressUp: w,
            shouldUseVirtualFocus: E,
            focus: x,
            isDisabled: T,
            onAction: C,
            allowsDifferentPressOrigin: P,
            linkBehavior: S = "action",
        } = e,
        k = (0, d.rd)();
    t = (0, h.Bi)(t);
    let A = (e) => {
        if ("keyboard" === e.pointerType && (0, o.N9)(e)) r.toggleSelection(b);
        else {
            if ("none" === r.selectionMode) return;
            if (r.isLink(b)) {
                if ("selection" === S && _.current) {
                    let t = r.getItemProps(b);
                    (k.open(_.current, e, t.href, t.routerOptions), r.setSelectedKeys(r.selectedKeys));
                    return;
                } else if ("override" === S || "none" === S) return;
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
            (E ? (0, c.vX)(_.current) : x ? x() : (0, a.bq)() !== _.current && _.current && (0, i.l)(_.current));
    }, [_, b, r.focusedKey, r.childFocusStrategy, r.isFocused, E]),
        (T = T || r.isDisabled(b)));
    let M = {};
    (E || T
        ? T &&
          (M.onMouseDown = (e) => {
              e.preventDefault();
          })
        : (M = {
              tabIndex: b === r.focusedKey ? 0 : -1,
              onFocus(e) {
                  (0, a.wt)(e) === _.current && r.setFocusedKey(b);
              },
          }),
        (0, v.useEffect)(() => {
            T && r.focusedKey === b && r.setFocusedKey(null);
        }, [r, T, b]));
    let R = r.isLink(b) && "override" === S,
        O = C && "action" === e.UNSTABLE_itemBehavior,
        I = r.isLink(b) && "selection" !== S && "none" !== S,
        D = !T && r.canSelectItem(b) && !R && !O,
        L = (C || I) && !T,
        N = L && ("replace" === r.selectionBehavior ? !D : !D || r.isEmpty),
        F = L && D && "replace" === r.selectionBehavior,
        j = N || F,
        V = (0, v.useRef)(null),
        B = j && D,
        U = (0, v.useRef)(!1),
        $ = (0, v.useRef)(!1),
        W = r.getItemProps(b),
        H = (e) => {
            (C && (C(), _.current?.dispatchEvent(new CustomEvent("react-aria-item-action", { bubbles: !0 }))),
                I && _.current && k.open(_.current, e, W.href, W.routerOptions));
        },
        z = { ref: _ };
    w
        ? ((z.onPressStart = (e) => {
              ((V.current = e.pointerType),
                  (U.current = B),
                  "keyboard" !== e.pointerType || (j && " " !== e.key) || A(e));
          }),
          P
              ? ((z.onPressUp = N
                    ? void 0
                    : (e) => {
                          "mouse" === e.pointerType && D && A(e);
                      }),
                (z.onPress = N
                    ? H
                    : (e) => {
                          "keyboard" !== e.pointerType && "mouse" !== e.pointerType && D && A(e);
                      }))
              : (z.onPress = (e) => {
                    N || (F && "mouse" !== e.pointerType)
                        ? ("keyboard" !== e.pointerType || "Enter" === e.key) && H(e)
                        : "keyboard" !== e.pointerType && D && A(e);
                }))
        : ((z.onPressStart = (e) => {
              ((V.current = e.pointerType),
                  (U.current = B),
                  ($.current = N),
                  !D ||
                      (("mouse" !== e.pointerType || N) && ("keyboard" !== e.pointerType || (L && " " !== e.key))) ||
                      A(e));
          }),
          (z.onPress = (e) => {
              ("touch" === e.pointerType ||
                  "pen" === e.pointerType ||
                  "virtual" === e.pointerType ||
                  ("keyboard" === e.pointerType && j && "Enter" === e.key) ||
                  ("mouse" === e.pointerType && $.current)) &&
                  (j ? H(e) : D && A(e));
          }));
    let K = (0, o.EG)(r.collection);
    if (
        ((M["data-collection"] = K),
        (M["data-key"] = b),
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
        W)
    )
        for (let e of ["onPressStart", "onPressEnd", "onPressChange", "onPress", "onPressUp", "onClick"])
            W[e] && (z[e] = (0, n.c)(z[e], W[e]));
    let { pressProps: G, isPressed: Y } = (0, f.d)(z),
        q = F
            ? (e) => {
                  "mouse" === V.current && (e.stopPropagation(), e.preventDefault(), H(e));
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
                h = (e) => (r ? e.pointerType === r : "mouse" === e.pointerType || "touch" === e.pointerType),
                { pressProps: b } = (0, f.d)({
                    isDisabled: t,
                    onPressStart(e) {
                        (e.continuePropagation(),
                            h(e) &&
                                (n && n({ ...e, type: "longpressstart" }),
                                (l.current = setTimeout(() => {
                                    (e.target.dispatchEvent(new PointerEvent("pointercancel", { bubbles: !0 })),
                                        c(e.target, "click", (e) => e.preventDefault(), { once: !0 }),
                                        (0, m.TW)(e.target).activeElement !== e.target && (0, p.e)(e.target),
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
                        (l.current && clearTimeout(l.current), i && h(e) && i({ ...e, type: "longpressend" }));
                    },
                }),
                _ = (0, g.I)(a && !t ? s : void 0);
            return { longPressProps: (0, u.v)(b, _) };
        })({
            isDisabled: !B,
            onLongPress(e) {
                "touch" === e.pointerType && (A(e), r.setSelectionBehavior("toggle"));
            },
        }),
        J =
            "none" !== S && r.isLink(b)
                ? (e) => {
                      d.Fe.isOpening || e.preventDefault();
                  }
                : void 0,
        Z = (0, u.v)(
            M,
            D || N || (E && !T) ? G : {},
            B ? X : {},
            {
                onDoubleClick: q,
                onDragStartCapture: (e) => {
                    "touch" === V.current && U.current && e.preventDefault();
                },
                onClick: J,
                id: t,
            },
            E ? { onMouseDown: (e) => e.preventDefault() } : void 0,
        ),
        Q = (e) => {
            let t = e;
            for (; t && t !== _.current;) {
                let e = t.getAttribute("data-collection");
                if (null != e) return e !== K;
                t = t.parentElement;
            }
            return (0, l.A)(e);
        },
        ee = Z.onPointerDown;
    Z.onPointerDown = (e) => {
        let t = (0, a.wt)(e);
        t && t !== _.current && Q(t) ? e.stopPropagation() : ee?.(e);
    };
    let et = Z.onMouseDown;
    return (
        (Z.onMouseDown = (e) => {
            let t = (0, a.wt)(e);
            t && t !== _.current && Q(t) ? e.stopPropagation() : et?.(e);
        }),
        {
            itemProps: Z,
            isPressed: Y,
            isSelected: r.isSelected(b),
            isFocused: r.isFocused && r.focusedKey === b,
            isDisabled: T,
            allowsSelection: D,
            hasAction: j,
        }
    );
}
