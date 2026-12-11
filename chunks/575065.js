t.d(n, { Td: () => _, PV: () => S });
var i = t(477900),
    l = t(582128),
    s = t(435558),
    r = t(192308),
    o = t(513461),
    a = t(503698),
    c = t.n(a),
    d = t(126600),
    u = t(840508),
    m = t(646514),
    x = t(916099),
    f = t(673185),
    h = t(565787),
    j = t(622629),
    v = t(834730),
    g = t(772838),
    p = t(939249),
    P = t(22231),
    E = t(241326),
    w = t(143133),
    b = t(828208),
    I = t(146587),
    y = t(290782),
    C = t(136516);
function R(e) {
    let { type: n } = e,
        t = l.useMemo(() => {
            switch (n) {
                case o.rX.MULTIPLE_CHOICE:
                    return { icon: x.ListBulletsIcon, text: I.intl.string((0, w.dU)(I.t.ooKh3m, y.default.Zk5UzU)) };
                case o.rX.PARAGRAPH:
                    return { icon: f.ChannelListIcon, text: I.intl.string(I.t.gG0JBN) };
                case o.rX.TEXT_INPUT:
                    return { icon: (0, h.k)(b.A), text: I.intl.string((0, w.dU)(I.t.w6Q9wz, y.default.jBapPA)) };
                case o.rX.TERMS:
                    return {
                        icon: j.BookCheckIcon,
                        text: I.intl.string((0, w.dU)(I.t["3pz9t3"], y.default["T5/Dw/"])),
                    };
                default:
                    return null;
            }
        }, [n]);
    return null == t
        ? null
        : (0, i.jsxs)("div", {
              className: C.L6,
              children: [
                  (0, i.jsx)(t.icon, { size: "xs", color: "currentColor" }),
                  (0, i.jsx)(v.E, { variant: "body-sm/medium", tag: "span", children: t.text }),
              ],
          });
}
function T(e) {
    let { title: n, field: t } = e;
    return (0, i.jsx)("div", {
        className: C._Q,
        children: (0, i.jsxs)("div", {
            className: C.ds,
            children: [
                (0, i.jsx)(v.E, { variant: "body-md/medium", className: C.ID, children: n }),
                (0, i.jsx)(R, { type: t.field_type }),
            ],
        }),
    });
}
let A = "FORM_FIELD";
function D(e) {
    let { index: n, field: t, isDropHovered: r, onDrop: o } = e,
        a = (0, s.debounce)(async (e, n, t) => {
            await o(e, n, t);
        }),
        x = l.useRef(null),
        [, f] = (0, d.i)({
            type: A,
            item: { index: n, field: t },
            end: (e, n) => {
                null == e || n.didDrop() || a(e.field, null, !0);
            },
        }),
        [, h] = (0, u.H)({
            accept: A,
            hover: (e, t) => {
                let { index: i } = e,
                    l = x.current?.getBoundingClientRect(),
                    s = t.getClientOffset();
                if (null == l || null == s) return;
                let r = (l.bottom - l.top) / 2,
                    o = s.y - l.top;
                (i < n && o < r) || (i > n && o < r) || i === n || a(e.field, n, !1);
            },
            drop: (e) => {
                a(e.field, n, !0);
            },
        });
    return (
        l.useLayoutEffect(
            () => (
                f(h(x)),
                () => {
                    (h(null), f(null));
                }
            ),
            [f, h],
        ),
        (0, i.jsxs)("div", {
            ref: x,
            "data-dnd-name": `field-${n}`,
            className: c()(C.cK, { [C.TG]: r }),
            children: [
                (0, i.jsx)("div", {
                    className: c()(C.VU, C.oE),
                    children: (0, i.jsx)(g.DragIcon, {
                        size: "xs",
                        className: C.co,
                        color: m.A.unsafe_rawColors.PRIMARY_400.css,
                    }),
                }),
                (0, i.jsx)(T, { ...e }),
            ],
        })
    );
}
function X(e) {
    return (0, i.jsxs)("div", {
        className: c()(C.e4, C.oE),
        children: [
            (0, i.jsx)("div", {
                className: C.Th,
                children: e.isDragEnabled ? (0, i.jsx)(D, { ...e }) : (0, i.jsx)(T, { ...e }),
            }),
            "side" === e.actionsLocation &&
                (0, i.jsxs)("div", {
                    className: c()(C.fc, C.oE, { [C.ZM]: e.canRemove }),
                    children: [
                        (0, i.jsx)(p.D, {
                            className: C.hP,
                            onClick: e.onEdit,
                            "aria-label": I.intl.string(I.t.bt75uw),
                            children: (0, i.jsx)(P.PencilIcon, { size: "xs" }),
                        }),
                        e.canRemove &&
                            (0, i.jsx)(p.D, {
                                className: C.hP,
                                onClick: e.onRemove,
                                "aria-label": I.intl.string(I.t.N86XcP),
                                children: (0, i.jsx)(E.TrashIcon, { size: "xs" }),
                            }),
                    ],
                }),
        ],
    });
}
let N = function (e) {
        let {
            formField: n,
            index: t,
            isDragEnabled: l,
            isDropHovered: s,
            onDrop: r,
            onEdit: o,
            onRemove: a,
            canRemove: c,
            actionsLocation: d,
        } = e;
        return (0, i.jsx)(X, {
            field: n,
            index: t,
            isDragEnabled: l,
            isDropHovered: s,
            onDrop: r,
            onEdit: o,
            onRemove: a,
            title: n.label,
            canRemove: c,
            actionsLocation: d,
        });
    },
    L = function (e) {
        let {
            formField: n,
            index: t,
            isDragEnabled: l,
            isDropHovered: s,
            onDrop: r,
            onEdit: o,
            onRemove: a,
            canRemove: c,
            actionsLocation: d,
        } = e;
        return (0, i.jsx)(X, {
            field: n,
            index: t,
            isDragEnabled: l,
            isDropHovered: s,
            onDrop: r,
            onEdit: o,
            onRemove: a,
            title: n.label,
            canRemove: c,
            actionsLocation: d,
        });
    },
    M = function (e) {
        let {
            formField: n,
            index: t,
            isDragEnabled: l,
            isDropHovered: s,
            onDrop: r,
            onEdit: o,
            onRemove: a,
            canRemove: c,
            title: d,
            actionsLocation: u,
        } = e;
        return (0, i.jsx)(X, {
            field: n,
            index: t,
            isDragEnabled: l,
            isDropHovered: s,
            onDrop: r,
            onEdit: o,
            onRemove: a,
            title: d,
            canRemove: c,
            actionsLocation: u,
        });
    },
    k = function (e) {
        let {
            formField: n,
            index: t,
            isDragEnabled: l,
            isDropHovered: s,
            onDrop: r,
            onEdit: o,
            onRemove: a,
            canRemove: c,
            actionsLocation: d,
        } = e;
        return (0, i.jsx)(X, {
            field: n,
            index: t,
            isDragEnabled: l,
            isDropHovered: s,
            onDrop: r,
            onEdit: o,
            onRemove: a,
            title: n.label,
            canRemove: c,
            actionsLocation: d,
        });
    };
function _(e) {
    let {
        dropHoveredIndex: n,
        formField: l,
        guild: a,
        index: c,
        isDragEnabled: d,
        submittedGuildJoinRequestsCount: u,
        removeFormField: m,
        updateFormField: x,
        updateFormFieldOrder: f,
        canRemove: h,
        actionsLocation: j,
    } = e;
    async function v(e) {
        await x(c, e);
    }
    let g = (0, s.uniqueId)(),
        p = n === c,
        P = {
            key: g,
            index: c,
            isDragEnabled: d,
            isDropHovered: p,
            onEdit: function () {
                0 === u
                    ? U(l, v, a)
                    : (0, r.mM)(async () => {
                          let { default: e } = await Promise.all([t.e(868193), t.e(494657)]).then(t.bind(t, 990424));
                          return (n) =>
                              (0, i.jsx)(e, {
                                  ...n,
                                  guildId: a.id,
                                  submittedGuildJoinRequestsCount: u,
                                  onConfirm: () => U(l, v, a),
                              });
                      });
            },
            onRemove: async function () {
                await m(c);
            },
            onDrop: async function (e, n, t) {
                await f(e, n, t);
            },
            canRemove: h,
            actionsLocation: j,
        };
    switch (l.field_type) {
        case o.rX.TERMS:
            return (0, i.jsx)(M, { title: I.intl.string(I.t["55+gic"]), formField: l, ...P });
        case o.rX.PARAGRAPH:
            return (0, i.jsx)(L, { formField: l, ...P });
        case o.rX.TEXT_INPUT:
            return (0, i.jsx)(k, { formField: l, ...P });
        case o.rX.MULTIPLE_CHOICE:
            return (0, i.jsx)(N, { formField: l, ...P });
        default:
            return null;
    }
}
function S(e, n, l) {
    switch (e) {
        case o.rX.TERMS:
            return (0, r.mM)(async () => {
                let { default: e } = await Promise.all([
                    t.e(242517),
                    t.e(955424),
                    t.e(890152),
                    t.e(78618),
                    t.e(132435),
                ]).then(t.bind(t, 24094));
                return (t) => (0, i.jsx)(e, { ...t, field: void 0, onSave: n, guild: l });
            });
        case o.rX.PARAGRAPH:
            return (0, r.mM)(async () => {
                let { ParagraphFormFieldModal: e } = await Promise.all([t.e(955424), t.e(78618), t.e(926510)]).then(
                    t.bind(t, 542717),
                );
                return (t) => (0, i.jsx)(e, { ...t, field: void 0, onSave: n });
            });
        case o.rX.TEXT_INPUT:
            return (0, r.mM)(async () => {
                let { TextInputFormFieldModal: e } = await Promise.all([t.e(955424), t.e(78618), t.e(926510)]).then(
                    t.bind(t, 542717),
                );
                return (t) => (0, i.jsx)(e, { ...t, field: void 0, onSave: n });
            });
        case o.rX.MULTIPLE_CHOICE:
            return (0, r.mM)(async () => {
                let { default: e } = await Promise.all([t.e(955424), t.e(78618), t.e(452981)]).then(t.bind(t, 520660));
                return (t) => (0, i.jsx)(e, { ...t, field: void 0, onSave: n });
            });
    }
}
function U(e, n, l) {
    switch (e.field_type) {
        case o.rX.TERMS:
            return (0, r.mM)(async () => {
                let { default: s } = await Promise.all([
                    t.e(242517),
                    t.e(955424),
                    t.e(890152),
                    t.e(78618),
                    t.e(132435),
                ]).then(t.bind(t, 24094));
                return (t) => (0, i.jsx)(s, { ...t, field: e, onSave: n, guild: l });
            });
        case o.rX.PARAGRAPH:
            return (0, r.mM)(async () => {
                let { ParagraphFormFieldModal: l } = await Promise.all([t.e(955424), t.e(78618), t.e(926510)]).then(
                    t.bind(t, 542717),
                );
                return (t) => (0, i.jsx)(l, { ...t, field: e, onSave: n });
            });
        case o.rX.TEXT_INPUT:
            return (0, r.mM)(async () => {
                let { TextInputFormFieldModal: l } = await Promise.all([t.e(955424), t.e(78618), t.e(926510)]).then(
                    t.bind(t, 542717),
                );
                return (t) => (0, i.jsx)(l, { ...t, field: e, onSave: n });
            });
        case o.rX.MULTIPLE_CHOICE:
            return (0, r.mM)(async () => {
                let { default: l } = await Promise.all([t.e(955424), t.e(78618), t.e(452981)]).then(t.bind(t, 520660));
                return (t) => (0, i.jsx)(l, { ...t, field: e, onSave: n });
            });
    }
}
