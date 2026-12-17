t.d(a, { layoutSystemConfig: () => eI });
var l = t(477900),
    n = t(582128),
    o = t(834730),
    r = t(534514),
    d = t(498381),
    s = t(217109),
    i = t(735353),
    c = t(364801),
    u = t(197498);
function h() {
    return (0, l.jsx)("div", { style: { background: "rgba(255, 255, 255, 0.6)", height: 120, minWidth: 120 } });
}
var b = t(450117),
    m = t(488757);
function x() {
    return (0, l.jsx)("div", {
        style: { display: "flex", justifyContent: "center", alignItems: "center" },
        children: (0, l.jsx)("div", { style: { height: 96, width: 96, borderRadius: 48, background: "grey" } }),
    });
}
function p() {
    return (0, l.jsx)("div", { style: { background: "rgba(255, 255, 255, 0.6)", height: 240 } });
}
var g = t(70613),
    j = t(968616),
    f = t(273340);
function y(e) {
    let { color: a, children: t } = e;
    return (0, l.jsx)("div", {
        style: {
            background: a,
            minHeight: 120,
            height: "100%",
            borderRadius: 8,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            fontWeight: "bold",
        },
        children: t,
    });
}
let v = {
    name: "Grid",
    id: "grid",
    component: function (e) {
        let {
            columns: a,
            paginationStrategy: t,
            perPage: n,
            paginationPosition: r,
            gridItemColumns: d,
            gridItemRows: i,
        } = e;
        return (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsx)(o.E, {
                    variant: "body-lg/semibold",
                    children:
                        "Grid is used to create a responsive grid layout. It takes a columns prop to define the number of columns (1-6). The grid automatically becomes responsive on smaller screens.",
                }),
                (0, l.jsx)("br", {}),
                (0, l.jsx)(o.E, {
                    variant: "body-lg/semibold",
                    children: "GridItem is (optionally) used to set the size of a grid itme in the grid.",
                }),
                (0, l.jsx)("div", {
                    style: { marginTop: 24 },
                    children: (0, l.jsxs)(s.Ay, {
                        columns: a,
                        paginationOptions: { paginationStrategy: t, perPage: n, paginationPosition: r },
                        children: [
                            (0, l.jsx)(y, { color: "red" }),
                            (0, l.jsx)(f.A, {
                                columns: d,
                                rows: i,
                                children: (0, l.jsx)(y, {
                                    color: "orange",
                                    children: (0, l.jsx)(o.E, { variant: "body-lg/semibold", children: "GridItem" }),
                                }),
                            }),
                            (0, l.jsx)(y, { color: "yellow" }),
                            (0, l.jsx)(y, { color: "green" }),
                            (0, l.jsx)(y, { color: "blue" }),
                            (0, l.jsx)(y, { color: "violet" }),
                            (0, l.jsx)(y, { color: "red" }),
                            (0, l.jsx)(y, { color: "orange" }),
                            (0, l.jsx)(y, { color: "yellow" }),
                            (0, l.jsx)(y, { color: "green" }),
                            (0, l.jsx)(y, { color: "blue" }),
                            (0, l.jsx)(y, { color: "violet" }),
                            (0, l.jsx)(y, { color: "red" }),
                            (0, l.jsx)(y, { color: "orange" }),
                            (0, l.jsx)(y, { color: "yellow" }),
                            (0, l.jsx)(y, { color: "green" }),
                            (0, l.jsx)(y, { color: "blue" }),
                            (0, l.jsx)(y, { color: "violet" }),
                            (0, l.jsx)(y, { color: "red" }),
                            (0, l.jsx)(y, { color: "orange" }),
                            (0, l.jsx)(y, { color: "yellow" }),
                            (0, l.jsx)(y, { color: "green" }),
                            (0, l.jsx)(y, { color: "blue" }),
                            (0, l.jsx)(y, {
                                color: "violet",
                                children: (0, l.jsx)(o.E, { variant: "body-lg/semibold", children: "Last Child" }),
                            }),
                        ],
                    }),
                }),
            ],
        });
    },
    controls: {
        columns: { label: "Columns", type: "number", defaultValue: 3 },
        paginationStrategy: {
            label: "Pagination Strategy",
            type: "select",
            defaultValue: j.oV.PAGINATE,
            options: [
                { label: "Paginate", value: j.oV.PAGINATE },
                { label: "Truncate", value: j.oV.TRUNCATE },
            ],
        },
        perPage: { label: "Grid Items per Page (default, all)", type: "number", defaultValue: 3 },
        paginationPosition: {
            label: "Pagination Position",
            type: "select",
            defaultValue: "bottom",
            options: [
                { label: "Top", value: "top" },
                { label: "Bottom", value: "bottom" },
            ],
        },
        gridItemColumns: { label: "Grid Item Columns", type: "number", defaultValue: 1 },
        gridItemRows: { label: "Grid Item Rows", type: "number", defaultValue: 1 },
    },
};
var k = t(435558),
    A = t(939249),
    S = t(331322),
    V = t(43990),
    I = t(150934),
    w = t(95477),
    E = t(691885),
    C = t(713387),
    T = t(449543),
    B = t(196637);
let L = [
    { id: "xxs", label: "xxs", value: "xxs" },
    { id: "xs", label: "xs", value: "xs" },
    { id: "sm", label: "sm", value: "sm" },
    { id: "md", label: "md", value: "md" },
    { id: "lg", label: "lg", value: "lg" },
    { id: "xl", label: "xl", value: "xl" },
    { id: "xxl", label: "xxl", value: "xxl" },
    { id: "none", label: "0px", value: 0 },
    { id: "4px", label: "4px", value: 4 },
    { id: "6px", label: "6px", value: 6 },
    { id: "8px", label: "8px", value: 8 },
    { id: "12px", label: "12px", value: 12 },
    { id: "16px", label: "16px", value: 16 },
    { id: "20px", label: "20px", value: 20 },
    { id: "24px", label: "24px", value: 24 },
    { id: "32px", label: "32px", value: 32 },
    { id: "40px", label: "40px", value: 40 },
];
function P() {
    return (0, l.jsx)("div", { style: { background: "rgba(255, 255, 255, 0.6)", height: 120 } });
}
var F = t(303720),
    H = t(560275);
let R = {
    title: "Containers",
    stories: [
        v,
        {
            name: "Card",
            id: "card",
            component: function () {
                return (0, l.jsxs)(l.Fragment, {
                    children: [
                        (0, l.jsx)(o.E, {
                            variant: "body-lg/semibold",
                            children:
                                "Card wraps its children in a container that has border-radius and elevation on hover.",
                        }),
                        (0, l.jsx)(o.E, {
                            variant: "body-lg/semibold",
                            children:
                                "It will take up the full width of the parent, and the minimum height for its children",
                        }),
                        (0, l.jsxs)(i.A, {
                            children: [
                                (0, l.jsx)(u.A, {
                                    children: (0, l.jsx)("div", {
                                        style: { background: "red" },
                                        children: (0, l.jsx)(h, {}),
                                    }),
                                }),
                                (0, l.jsx)(u.A, {
                                    children: (0, l.jsx)("div", {
                                        style: { background: "orange" },
                                        children: (0, l.jsx)(h, {}),
                                    }),
                                }),
                                (0, l.jsx)(u.A, {
                                    children: (0, l.jsx)("div", {
                                        style: { background: "yellow" },
                                        children: (0, l.jsx)(h, {}),
                                    }),
                                }),
                                (0, l.jsx)(u.A, {
                                    children: (0, l.jsx)("div", {
                                        style: { background: "green" },
                                        children: (0, l.jsx)(h, {}),
                                    }),
                                }),
                                (0, l.jsx)(u.A, {
                                    children: (0, l.jsx)("div", {
                                        style: { background: "blue" },
                                        children: (0, l.jsx)(h, {}),
                                    }),
                                }),
                                (0, l.jsx)(u.A, {
                                    children: (0, l.jsx)("div", {
                                        style: { background: "violet" },
                                        children: (0, l.jsx)(h, {}),
                                    }),
                                }),
                            ],
                        }),
                        (0, l.jsxs)(i.A, {
                            children: [
                                (0, l.jsx)(o.E, {
                                    variant: "body-md/normal",
                                    children: "Cards inside of a horizontal stack with a min-width of 120px",
                                }),
                                (0, l.jsxs)(d.Ym, {
                                    direction: "horizontal",
                                    children: [
                                        (0, l.jsx)(u.A, {
                                            children: (0, l.jsx)("div", {
                                                style: { background: "red" },
                                                children: (0, l.jsx)(h, {}),
                                            }),
                                        }),
                                        (0, l.jsx)(u.A, {
                                            children: (0, l.jsx)("div", {
                                                style: { background: "orange" },
                                                children: (0, l.jsx)(h, {}),
                                            }),
                                        }),
                                        (0, l.jsx)(u.A, {
                                            children: (0, l.jsx)("div", {
                                                style: { background: "yellow" },
                                                children: (0, l.jsx)(h, {}),
                                            }),
                                        }),
                                        (0, l.jsx)(u.A, {
                                            children: (0, l.jsx)("div", {
                                                style: { background: "green" },
                                                children: (0, l.jsx)(h, {}),
                                            }),
                                        }),
                                        (0, l.jsx)(u.A, {
                                            children: (0, l.jsx)("div", {
                                                style: { background: "blue" },
                                                children: (0, l.jsx)(h, {}),
                                            }),
                                        }),
                                        (0, l.jsx)(u.A, {
                                            children: (0, l.jsx)("div", {
                                                style: { background: "violet" },
                                                children: (0, l.jsx)(h, {}),
                                            }),
                                        }),
                                    ],
                                }),
                            ],
                        }),
                    ],
                });
            },
            controls: {},
        },
        {
            name: "Section",
            id: "section",
            component: function (e) {
                let { verticalMargin: a, padding: t } = e;
                return (0, l.jsxs)(l.Fragment, {
                    children: [
                        (0, l.jsx)(o.E, {
                            variant: "body-lg/semibold",
                            children:
                                "Section is used to space out sections of the page. It takes a vertical margin to apply margin above and below, as well as padding to inset its children.",
                        }),
                        (0, l.jsxs)("div", {
                            children: [
                                (0, l.jsx)("div", {
                                    style: { background: "red" },
                                    children: (0, l.jsx)(i.A, {
                                        verticalMargin: a,
                                        padding: t,
                                        children: (0, l.jsx)(P, {}),
                                    }),
                                }),
                                (0, l.jsx)("div", {
                                    style: { background: "orange" },
                                    children: (0, l.jsx)(i.A, {
                                        verticalMargin: a,
                                        padding: t,
                                        children: (0, l.jsx)(P, {}),
                                    }),
                                }),
                                (0, l.jsx)("div", {
                                    style: { background: "yellow" },
                                    children: (0, l.jsx)(i.A, {
                                        verticalMargin: a,
                                        padding: t,
                                        children: (0, l.jsx)(P, {}),
                                    }),
                                }),
                                (0, l.jsx)("div", {
                                    style: { background: "green" },
                                    children: (0, l.jsx)(i.A, {
                                        verticalMargin: a,
                                        padding: t,
                                        children: (0, l.jsx)(P, {}),
                                    }),
                                }),
                                (0, l.jsx)("div", {
                                    style: { background: "blue" },
                                    children: (0, l.jsx)(i.A, {
                                        verticalMargin: a,
                                        padding: t,
                                        children: (0, l.jsx)(P, {}),
                                    }),
                                }),
                                (0, l.jsx)("div", {
                                    style: { background: "violet" },
                                    children: (0, l.jsx)(i.A, {
                                        verticalMargin: a,
                                        padding: t,
                                        children: (0, l.jsx)(P, {}),
                                    }),
                                }),
                            ],
                        }),
                    ],
                });
            },
            controls: {
                verticalMargin: { label: "Vertical Margin", type: "number", defaultValue: 16 },
                padding: { label: "Padding", type: "number", defaultValue: 8 },
            },
        },
        {
            name: "BackgroundImage",
            id: "background-image",
            component: function (e) {
                let { backgroundImage: a, secondBackgroundImage: t } = e;
                return (0, l.jsxs)("div", {
                    children: [
                        (0, l.jsx)(o.E, {
                            variant: "body-lg/semibold",
                            children:
                                "Background Image just takes children and displays them in with a background image behind them, and some padding to add inset",
                        }),
                        (0, l.jsx)(c.A, {
                            backgroundImage: { src: a },
                            children: (0, l.jsx)(i.A, {
                                children: (0, l.jsx)(s.Ay, {
                                    columns: 2,
                                    children: (0, l.jsxs)(d.Ym, {
                                        direction: "vertical",
                                        children: [
                                            (0, l.jsx)(r.D, {
                                                variant: "heading-xxl/semibold",
                                                children: "What can I get with orbs?",
                                            }),
                                            (0, l.jsx)(o.E, {
                                                variant: "body-md/normal",
                                                children:
                                                    "Spend Orbs on exclusives or grab your favorites from the shop",
                                            }),
                                        ],
                                    }),
                                }),
                            }),
                        }),
                        (0, l.jsx)(i.A, {
                            children: (0, l.jsx)(o.E, {
                                variant: "body-lg/semibold",
                                children: "It also automatically handles animated asset urls",
                            }),
                        }),
                        (0, l.jsx)(c.A, {
                            backgroundImage: { src: t },
                            children: (0, l.jsx)(i.A, {
                                children: (0, l.jsx)(s.Ay, {
                                    columns: 2,
                                    children: (0, l.jsxs)(d.Ym, {
                                        direction: "vertical",
                                        children: [
                                            (0, l.jsx)(r.D, {
                                                variant: "heading-xxl/semibold",
                                                children: "What can I get with orbs?",
                                            }),
                                            (0, l.jsx)(o.E, {
                                                variant: "body-md/normal",
                                                children:
                                                    "Spend Orbs on exclusives or grab your favorites from the shop",
                                            }),
                                        ],
                                    }),
                                }),
                            }),
                        }),
                    ],
                });
            },
            controls: {
                backgroundImage: {
                    label: "Background Image",
                    type: "text",
                    defaultValue:
                        "https://cdn.discordapp.com/assets/content/1a68031e600ecb954fd6ea9d28ab0c0544457623f7a2c0f2b9137569c32800e8",
                },
                secondBackgroundImage: {
                    label: "Second Background Image",
                    type: "text",
                    defaultValue:
                        "https://cdn.discordapp.com/assets/content/5029a9a78bdc28cef510f1bfdac9addb8b88664ecd81902baccba38d3e1104b0",
                },
            },
        },
        {
            name: "GradientBackground",
            id: "gradient-background",
            component: function (e) {
                let { color1: a, color2: t, color3: n, angle: c } = e,
                    u = [a, t, n].filter((e) => null != e && "" !== e);
                return (0, l.jsxs)("div", {
                    children: [
                        (0, l.jsx)(o.E, {
                            variant: "body-lg/semibold",
                            children:
                                "GradientBackground takes a `colors` array and renders a linear gradient behind its children at the given angle.",
                        }),
                        (0, l.jsx)(g.A, {
                            colors: u,
                            angle: c,
                            children: (0, l.jsx)(i.A, {
                                children: (0, l.jsx)(s.Ay, {
                                    columns: 2,
                                    children: (0, l.jsxs)(d.Ym, {
                                        direction: "vertical",
                                        children: [
                                            (0, l.jsx)(r.D, {
                                                variant: "heading-xxl/semibold",
                                                children: "What can I get with orbs?",
                                            }),
                                            (0, l.jsx)(o.E, {
                                                variant: "body-md/normal",
                                                children:
                                                    "Spend Orbs on exclusives or grab your favorites from the shop",
                                            }),
                                        ],
                                    }),
                                }),
                            }),
                        }),
                    ],
                });
            },
            controls: {
                color1: { label: "Color 1", type: "color", defaultValue: "#5865f2" },
                color2: { label: "Color 2", type: "color", defaultValue: "#eb459e" },
                color3: { label: "Color 3 (optional)", type: "color", defaultValue: "" },
                angle: { label: "Angle (deg)", type: "slider", defaultValue: 180, minValue: 0, maxValue: 360 },
            },
        },
        {
            name: "Interactive H Scroll",
            id: "interactive-h-scroll",
            component: function () {
                let [e, a] = n.useState(15),
                    [t, o] = n.useState(8),
                    [r, d] = n.useState("xl"),
                    [s, i] = n.useState(!0),
                    c = n.useMemo(
                        () =>
                            [...Array(e)].map((e, a) =>
                                (0, l.jsx)(
                                    A.D,
                                    {
                                        className: B.j,
                                        onClick: () => console.log(a),
                                        children: (0, l.jsxs)(S.B, {
                                            direction: "vertical",
                                            justify: "space-between",
                                            align: "center",
                                            children: [
                                                (0, l.jsx)("div", { children: a }),
                                                a % 3 == 0 &&
                                                    (0, l.jsx)(V.$, {
                                                        onClick: () => console.log(`clicked button ${a}`),
                                                        text: "Click Me",
                                                    }),
                                            ],
                                        }),
                                    },
                                    a,
                                ),
                            ),
                        [e],
                    );
                return (0, l.jsxs)("div", {
                    children: [
                        (0, l.jsx)(T.A, { gap: t, edgeFade: r, hideActionsWhenDisabled: s, children: c }),
                        (0, l.jsx)(C.nB, {}),
                        (0, l.jsxs)(C.MG, {
                            children: [
                                (0, l.jsx)(I.S, {
                                    checked: s,
                                    onChange: () => i(!s),
                                    label: "Hide Actions When Disabled",
                                }),
                                (0, l.jsx)(w.k, {
                                    type: "number",
                                    min: 0,
                                    value: e.toString(),
                                    onChange: (e) => {
                                        a((0, k.clamp)(+e, 0, 100));
                                    },
                                    label: "Children Count",
                                }),
                            ],
                        }),
                        (0, l.jsx)(C.MG, {
                            children: (0, l.jsx)(E.l, {
                                value: t,
                                options: L,
                                onSelectionChange: o,
                                label: "Children Gap",
                                selectionMode: "single",
                                fullWidth: !0,
                            }),
                        }),
                        (0, l.jsx)(C.MG, {
                            children: (0, l.jsx)(E.l, {
                                value: r,
                                options: L,
                                onSelectionChange: d,
                                label: "Edge Fade Space",
                                selectionMode: "single",
                                fullWidth: !0,
                            }),
                        }),
                    ],
                });
            },
            controls: {},
        },
        {
            name: "Carousel",
            id: "carousel",
            component: function (e) {
                return (0, l.jsxs)(l.Fragment, {
                    children: [
                        (0, l.jsx)(o.E, {
                            variant: "body-lg/normal",
                            children: "Carousel steps through the children with a swipe and fade animation.",
                        }),
                        (0, l.jsx)(o.E, {
                            variant: "body-md/normal",
                            children:
                                "It has very minimal configuration options, instead choosing to be opinionated about the functionality of a carousel in a Layout System world.",
                        }),
                        (0, l.jsx)(o.E, {
                            variant: "body-md/normal",
                            children:
                                "The carousel will pause slidding when the mouse hovers it, and resume on mouse leave.",
                        }),
                        (0, l.jsx)(i.A, {
                            children: (0, l.jsxs)(m.A, {
                                ...e,
                                children: [
                                    (0, l.jsx)("div", { style: { background: "red" }, children: (0, l.jsx)(p, {}) }),
                                    (0, l.jsx)("div", { style: { background: "orange" }, children: (0, l.jsx)(p, {}) }),
                                    (0, l.jsx)("div", { style: { background: "yellow" }, children: (0, l.jsx)(p, {}) }),
                                    (0, l.jsx)("div", { style: { background: "green" }, children: (0, l.jsx)(p, {}) }),
                                    (0, l.jsx)("div", { style: { background: "blue" }, children: (0, l.jsx)(p, {}) }),
                                    (0, l.jsx)("div", { style: { background: "violet" }, children: (0, l.jsx)(p, {}) }),
                                ],
                            }),
                        }),
                        (0, l.jsxs)(i.A, {
                            children: [
                                (0, l.jsx)(o.E, {
                                    variant: "body-md/normal",
                                    children:
                                        "Here is an example of what a carousel inside of a card might look like for showing off different products",
                                }),
                                (0, l.jsx)("br", {}),
                                (0, l.jsx)(u.A, {
                                    children: (0, l.jsx)("div", {
                                        style: {
                                            background: "white",
                                            padding: 12,
                                            borderRadius: 8,
                                            aspectRatio: "1/1",
                                            maxWidth: 240,
                                            display: "flex",
                                            overflow: "hidden",
                                        },
                                        children: (0, l.jsxs)(m.A, {
                                            ...e,
                                            children: [
                                                (0, l.jsx)(x, {}),
                                                (0, l.jsx)(x, {}),
                                                (0, l.jsx)(x, {}),
                                                (0, l.jsx)(x, {}),
                                                (0, l.jsx)(x, {}),
                                            ],
                                        }),
                                    }),
                                }),
                            ],
                        }),
                        (0, l.jsxs)(i.A, {
                            children: [
                                (0, l.jsx)(o.E, {
                                    variant: "body-md/normal",
                                    children: "And here is an example of a FeaturedBlock Carousel",
                                }),
                                (0, l.jsx)("br", {}),
                                (0, l.jsxs)(m.A, {
                                    ...e,
                                    children: [
                                        (0, l.jsx)(b.A, {
                                            href: "",
                                            backgroundImage: {
                                                src: "https://cdn.discordapp.com/assets/content/cd657aa88cb5c636a97dd3a5d68debfb009515cdc1c541296c1ac4e3ad5fc63e",
                                            },
                                            logoSrc: {
                                                src: "https://cdn.discordapp.com/assets/content/272efe50874c7fc6e788078e6f8b5fdfc40a7de7358fe3672f1b5e3659047bda",
                                            },
                                            supplementalImage: {
                                                src: "https://cdn.discordapp.com/assets/content/c73a78420e788a01f10ae7106a1b858e78fffd11e0e2eee6ece0acf192bc3bf3.png",
                                            },
                                            ctaText: "View The Collection",
                                        }),
                                        (0, l.jsx)(b.A, {
                                            href: "",
                                            backgroundImage: {
                                                src: "https://cdn.discordapp.com/assets/content/cd657aa88cb5c636a97dd3a5d68debfb009515cdc1c541296c1ac4e3ad5fc63e",
                                            },
                                            logoSrc: {
                                                src: "https://cdn.discordapp.com/assets/content/272efe50874c7fc6e788078e6f8b5fdfc40a7de7358fe3672f1b5e3659047bda",
                                            },
                                            supplementalImage: {
                                                src: "https://cdn.discordapp.com/assets/content/c73a78420e788a01f10ae7106a1b858e78fffd11e0e2eee6ece0acf192bc3bf3.png",
                                            },
                                            ctaText: "View The Collection",
                                        }),
                                        (0, l.jsx)(b.A, {
                                            href: "",
                                            backgroundImage: {
                                                src: "https://cdn.discordapp.com/assets/content/cd657aa88cb5c636a97dd3a5d68debfb009515cdc1c541296c1ac4e3ad5fc63e",
                                            },
                                            logoSrc: {
                                                src: "https://cdn.discordapp.com/assets/content/272efe50874c7fc6e788078e6f8b5fdfc40a7de7358fe3672f1b5e3659047bda",
                                            },
                                            supplementalImage: {
                                                src: "https://cdn.discordapp.com/assets/content/c73a78420e788a01f10ae7106a1b858e78fffd11e0e2eee6ece0acf192bc3bf3.png",
                                            },
                                            ctaText: "View The Collection",
                                        }),
                                        (0, l.jsx)(b.A, {
                                            href: "",
                                            backgroundImage: {
                                                src: "https://cdn.discordapp.com/assets/content/cd657aa88cb5c636a97dd3a5d68debfb009515cdc1c541296c1ac4e3ad5fc63e",
                                            },
                                            logoSrc: {
                                                src: "https://cdn.discordapp.com/assets/content/272efe50874c7fc6e788078e6f8b5fdfc40a7de7358fe3672f1b5e3659047bda",
                                            },
                                            supplementalImage: {
                                                src: "https://cdn.discordapp.com/assets/content/c73a78420e788a01f10ae7106a1b858e78fffd11e0e2eee6ece0acf192bc3bf3.png",
                                            },
                                            ctaText: "View The Collection",
                                        }),
                                    ],
                                }),
                            ],
                        }),
                    ],
                });
            },
            controls: {
                slideDuration: {
                    label: "Slide Duration (production default is 5000)",
                    type: "number",
                    defaultValue: 2500,
                },
                paused: { label: "Pause", type: "boolean", defaultValue: !1 },
            },
        },
        {
            name: "Skeleton",
            id: "skeleton",
            component: function () {
                return (0, l.jsxs)(l.Fragment, {
                    children: [
                        (0, l.jsx)(o.E, {
                            variant: "body-lg/semibold",
                            children:
                                "Skeleton provides a loading placeholder with a shimmer effect while content is being loaded.",
                        }),
                        (0, l.jsx)(o.E, {
                            variant: "body-lg/normal",
                            children:
                                "Skeleton hides its children and applies a mask over the whole container of the child",
                        }),
                        (0, l.jsx)(o.E, {
                            variant: "body-lg/normal",
                            children:
                                "Skeleton always puts a border radius on the shimmer. It might not match the child's radius.",
                        }),
                        (0, l.jsxs)(i.A, {
                            children: [
                                (0, l.jsx)(o.E, { variant: "body-md/normal", children: "Basic rectangular skeleton" }),
                                (0, l.jsx)(H.A, {
                                    children: (0, l.jsx)("div", {
                                        style: { height: 120, width: "100%", background: "transparent" },
                                    }),
                                }),
                            ],
                        }),
                        (0, l.jsx)(o.E, {
                            variant: "body-lg/normal",
                            children:
                                "Here we have a Grid with three Skeleton children that are wrapping three ShopProductCard to simulate a shop loading state",
                        }),
                        (0, l.jsx)(i.A, {
                            children: (0, l.jsxs)(s.Ay, {
                                columns: 3,
                                children: [
                                    (0, l.jsx)(H.A, { children: (0, l.jsx)(F.A, { skuId: "1458472704192811088" }) }),
                                    (0, l.jsx)(H.A, { children: (0, l.jsx)(F.A, { skuId: "1458472704192811088" }) }),
                                    (0, l.jsx)(H.A, { children: (0, l.jsx)(F.A, { skuId: "1458472704192811088" }) }),
                                ],
                            }),
                        }),
                        (0, l.jsx)(o.E, {
                            variant: "body-lg/normal",
                            children:
                                "Here we have a Grid with two Skeleton children that are wrapping two FeaturedCollection to simulate a shop loading state",
                        }),
                        (0, l.jsx)(i.A, {
                            children: (0, l.jsxs)(s.Ay, {
                                columns: 2,
                                children: [
                                    (0, l.jsx)(H.A, {
                                        children: (0, l.jsx)(b.A, {
                                            backgroundImage: {
                                                src: "https://cdn.discordapp.com/assets/content/cd657aa88cb5c636a97dd3a5d68debfb009515cdc1c541296c1ac4e3ad5fc63e",
                                            },
                                            logoSrc: {
                                                src: "https://cdn.discordapp.com/assets/content/272efe50874c7fc6e788078e6f8b5fdfc40a7de7358fe3672f1b5e3659047bda",
                                            },
                                            supplementalImage: {
                                                src: "https://cdn.discordapp.com/assets/content/c73a78420e788a01f10ae7106a1b858e78fffd11e0e2eee6ece0acf192bc3bf3.png",
                                            },
                                            href: "",
                                            ctaText: "Take Me There",
                                        }),
                                    }),
                                    (0, l.jsx)(H.A, {
                                        children: (0, l.jsx)(b.A, {
                                            backgroundImage: {
                                                src: "https://cdn.discordapp.com/assets/content/cd657aa88cb5c636a97dd3a5d68debfb009515cdc1c541296c1ac4e3ad5fc63e",
                                            },
                                            logoSrc: {
                                                src: "https://cdn.discordapp.com/assets/content/272efe50874c7fc6e788078e6f8b5fdfc40a7de7358fe3672f1b5e3659047bda",
                                            },
                                            supplementalImage: {
                                                src: "https://cdn.discordapp.com/assets/content/c73a78420e788a01f10ae7106a1b858e78fffd11e0e2eee6ece0acf192bc3bf3.png",
                                            },
                                            href: "",
                                            ctaText: "Take Me There",
                                        }),
                                    }),
                                ],
                            }),
                        }),
                    ],
                });
            },
            controls: {},
        },
    ],
};
var D = t(436476),
    O = t(873580),
    G = t(650993),
    M = t(801966),
    W = t(449388);
let z = function (e) {
    let { backgroundImage: a, href: t, ctaText: n } = e,
        r = (0, M.W)(n ?? "");
    return (0, l.jsx)("div", {
        className: W.q,
        children: (0, l.jsx)(c.A, {
            backgroundImage: a,
            backgroundPosition: "left",
            children: (0, l.jsx)("div", {
                className: W.R,
                children: (0, l.jsx)(o.E, { variant: "body-lg/semibold", color: "text-overlay-light", children: r }),
            }),
        }),
    });
};
var N = t(834805);
function K() {
    return (0, l.jsx)("div", { style: { height: 250, width: 250, background: "pink", borderRadius: 6 } });
}
var U = t(74871);
function Y() {
    return (0, l.jsx)("div", { style: { height: 250, width: 250, background: "pink", borderRadius: 6 } });
}
let _ = {
    title: "Heroes",
    stories: [
        {
            name: "ContainedHero",
            id: "contained-hero",
            component: function (e) {
                let {
                    containerHeight: a,
                    showChildren: t,
                    bannerSrc: n,
                    animatedBannerSrc: o,
                    logoSrc: r,
                    href: d,
                    backgroundColor: s,
                } = e;
                function i() {
                    return t
                        ? (0, l.jsxs)(T.A, {
                              children: [
                                  (0, l.jsx)(K, {}),
                                  (0, l.jsx)(K, {}),
                                  (0, l.jsx)(K, {}),
                                  (0, l.jsx)(K, {}),
                                  (0, l.jsx)(K, {}),
                                  (0, l.jsx)(K, {}),
                                  (0, l.jsx)(K, {}),
                                  (0, l.jsx)(K, {}),
                                  (0, l.jsx)(K, {}),
                                  (0, l.jsx)(K, {}),
                              ],
                          })
                        : null;
                }
                return (0, l.jsxs)(l.Fragment, {
                    children: [
                        (0, l.jsx)("div", {
                            style: { height: t ? void 0 : a },
                            children: (0, l.jsx)(N.A, {
                                bannerSrc: { src: n },
                                logoSrc: { src: r },
                                href: d,
                                backgroundColor: s,
                                children: i(),
                            }),
                        }),
                        (0, l.jsx)("br", {}),
                        (0, l.jsx)("div", {
                            style: { height: t ? void 0 : a },
                            children: (0, l.jsx)(N.A, {
                                bannerSrc: { src: o },
                                logoSrc: { src: r },
                                href: d,
                                backgroundColor: s,
                                children: i(),
                            }),
                        }),
                    ],
                });
            },
            controls: {
                bannerSrc: {
                    label: "Banner Source",
                    type: "text",
                    defaultValue:
                        "https://cdn.discordapp.com/assets/content/cd657aa88cb5c636a97dd3a5d68debfb009515cdc1c541296c1ac4e3ad5fc63e",
                },
                animatedBannerSrc: {
                    label: "Animated Banner Source (GIF/WebP)",
                    type: "text",
                    defaultValue:
                        "https://cdn.discordapp.com/assets/content/5029a9a78bdc28cef510f1bfdac9addb8b88664ecd81902baccba38d3e1104b0",
                },
                logoSrc: {
                    label: "Logo Source",
                    type: "text",
                    defaultValue:
                        "https://cdn.discordapp.com/assets/content/272efe50874c7fc6e788078e6f8b5fdfc40a7de7358fe3672f1b5e3659047bda",
                },
                backgroundColor: { label: "Background Color", type: "text", defaultValue: "#171D55" },
                href: { label: "Href", type: "text", defaultValue: "/shop?tab=catalog" },
                containerHeight: { label: "Container Height", type: "number", defaultValue: 150 },
                showChildren: { label: "Show Children", type: "boolean", defaultValue: !1 },
            },
        },
        {
            name: "FullHero",
            id: "full-hero",
            component: function (e) {
                let { bannerSrc: a, animatedBannerSrc: t, logoSrc: n, backgroundColor: o, href: r } = e;
                return (0, l.jsx)(U.A, {
                    bannerSrc: "" !== t ? [{ src: t }, { src: a }] : { src: a },
                    logoSrc: "" !== n ? { src: n } : void 0,
                    backgroundColor: o,
                    href: "" !== r ? r : void 0,
                    children: (0, l.jsxs)(T.A, {
                        children: [
                            (0, l.jsx)(Y, {}),
                            (0, l.jsx)(Y, {}),
                            (0, l.jsx)(Y, {}),
                            (0, l.jsx)(Y, {}),
                            (0, l.jsx)(Y, {}),
                            (0, l.jsx)(Y, {}),
                            (0, l.jsx)(Y, {}),
                            (0, l.jsx)(Y, {}),
                            (0, l.jsx)(Y, {}),
                            (0, l.jsx)(Y, {}),
                        ],
                    }),
                });
            },
            controls: {
                bannerSrc: {
                    label: "Banner Source",
                    type: "text",
                    defaultValue:
                        "https://cdn.discordapp.com/assets/content/cd657aa88cb5c636a97dd3a5d68debfb009515cdc1c541296c1ac4e3ad5fc63e",
                },
                animatedBannerSrc: { label: "Animated Banner Source (GIF/WebP)", type: "text", defaultValue: "" },
                logoSrc: {
                    label: "Logo Source",
                    type: "text",
                    defaultValue:
                        "https://cdn.discordapp.com/assets/content/272efe50874c7fc6e788078e6f8b5fdfc40a7de7358fe3672f1b5e3659047bda",
                },
                backgroundColor: { label: "Background Color", type: "text", defaultValue: "#171D55" },
                href: { label: "Href", type: "text", defaultValue: "/shop?tab=catalog" },
            },
        },
    ],
};
var J = t(561769),
    $ = t(817934),
    q = t(441136),
    Q = t(160862);
function Z(e) {
    let { value: a, onChange: t } = e,
        o = n.useRef(null),
        r = a.match(/\n*$/)?.[0] ?? "",
        d = a.slice(0, a.length - r.length);
    return (0, l.jsxs)("div", {
        className: Q.t,
        children: [
            (0, l.jsxs)("pre", {
                className: Q.c5,
                "aria-hidden": "true",
                children: [(0, l.jsx)(q.E, { code: d, lang: "json", className: "hljs" }), r],
            }),
            (0, l.jsx)("textarea", {
                ref: o,
                className: Q.mW,
                value: a,
                onChange: function (e) {
                    t(e.target.value);
                },
                onScroll: function (e) {
                    let a = e.target,
                        t = a.previousElementSibling;
                    null != t && ((t.scrollTop = a.scrollTop), (t.scrollLeft = a.scrollLeft));
                },
                onKeyDown: function (e) {
                    if ("Tab" === e.key) {
                        e.preventDefault();
                        let l = e.target,
                            n = l.selectionStart,
                            r = l.selectionEnd;
                        if (e.shiftKey) {
                            let e = a.lastIndexOf("\n", n - 1) + 1,
                                l = a.indexOf("\n", n),
                                r = a.substring(e, -1 === l ? a.length : l),
                                d = 0;
                            for (let e = 0; e < Math.min(2, r.length); e++)
                                if (" " === r[e]) d++;
                                else break;
                            d > 0 &&
                                (t(a.substring(0, e) + a.substring(e + d)),
                                setTimeout(() => {
                                    if (null != o.current) {
                                        let a = Math.max(e, n - d);
                                        o.current.selectionStart = o.current.selectionEnd = a;
                                    }
                                }, 0));
                        } else
                            (t(a.substring(0, n) + "  " + a.substring(r)),
                                setTimeout(() => {
                                    null != o.current && (o.current.selectionStart = o.current.selectionEnd = n + 2);
                                }, 0));
                    }
                },
                spellCheck: !1,
                autoCapitalize: "off",
                autoComplete: "off",
                autoCorrect: "off",
                rows: 30,
            }),
        ],
    });
}
var X = t(356118),
    ee = t(758836),
    ea = t(146587),
    et = t(145031);
let el = { prioritizedCurrency: ee.Hi.ORBS };
var en = t(3830),
    eo = t(338124),
    er = t(993077),
    ed = t(824388);
function es(e) {
    let { color: a, children: t } = e;
    return (0, l.jsx)(er.Z, {
        style: { backgroundColor: a, padding: "16px", minWidth: "100px", minHeight: "100px" },
        children: (0, l.jsx)(o.E, { variant: "body-md/semibold", children: t }),
    });
}
var ei = t(32236),
    ec = t(572204);
let eu = {
    title: "Mana",
    stories: [
        {
            name: "Button",
            id: "layout-system-button",
            component: function (e) {
                return (0, l.jsxs)(l.Fragment, {
                    children: [
                        (0, l.jsx)(o.E, {
                            variant: "body-lg/semibold",
                            children: "Button component for Layout System interactions.",
                        }),
                        (0, l.jsxs)(S.B, {
                            direction: "vertical",
                            children: [
                                (0, l.jsx)(en.A, { ...e }),
                                (0, l.jsx)("hr", {}),
                                (0, l.jsx)(en.A, { href: e.href, ctaText: "Variant = primary", variant: "primary" }),
                                (0, l.jsx)(en.A, {
                                    href: e.href,
                                    ctaText: "Variant = secondary",
                                    variant: "secondary",
                                }),
                                (0, l.jsx)(en.A, {
                                    href: e.href,
                                    ctaText: "Variant = critical-primary",
                                    variant: "critical-primary",
                                }),
                                (0, l.jsx)(en.A, {
                                    href: e.href,
                                    ctaText: "Variant = critical-secondary",
                                    variant: "critical-secondary",
                                }),
                                (0, l.jsx)(en.A, { href: e.href, ctaText: "Variant = active", variant: "active" }),
                                (0, l.jsx)(en.A, {
                                    href: e.href,
                                    ctaText: "Variant = overlay-primary",
                                    variant: "overlay-primary",
                                }),
                                (0, l.jsx)(en.A, {
                                    href: e.href,
                                    ctaText: "Variant = overlay-secondary",
                                    variant: "overlay-secondary",
                                }),
                                (0, l.jsx)(en.A, {
                                    href: e.href,
                                    ctaText: "Variant = expressive",
                                    variant: "expressive",
                                }),
                            ],
                        }),
                    ],
                });
            },
            controls: {
                href: { type: "text", label: "URL", defaultValue: "https://discord.com" },
                ctaText: { type: "text", label: "Button Text", defaultValue: "Click Me" },
                variant: {
                    type: "select",
                    label: "Variant",
                    defaultValue: "secondary",
                    options: [
                        { label: "Primary", value: "primary" },
                        { label: "Secondary", value: "secondary" },
                        { label: "Critical Primary", value: "critical-primary" },
                        { label: "Critical Secondary", value: "critical-secondary" },
                        { label: "Active", value: "active" },
                        { label: "Overlay Primary", value: "overlay-primary" },
                        { label: "Overlay Secondary", value: "overlay-secondary" },
                        { label: "Expressive", value: "expressive" },
                    ],
                },
            },
        },
        {
            name: "Heading",
            id: "layout-system-heading",
            component: function (e) {
                return (0, l.jsxs)(l.Fragment, {
                    children: [
                        (0, l.jsx)(o.E, {
                            variant: "body-lg/semibold",
                            children: "Heading component for Layout System content.",
                        }),
                        (0, l.jsx)(eo.A, { ...e }),
                        (0, l.jsx)("hr", {}),
                        (0, l.jsx)(eo.A, { content: "Variant = heading-xs/medium", variant: "heading-xs/medium" }),
                        (0, l.jsx)(eo.A, { content: "Variant = heading-xs/semibold", variant: "heading-xs/semibold" }),
                        (0, l.jsx)(eo.A, { content: "Variant = heading-sm/medium", variant: "heading-sm/medium" }),
                        (0, l.jsx)(eo.A, { content: "Variant = heading-sm/semibold", variant: "heading-sm/semibold" }),
                        (0, l.jsx)(eo.A, { content: "Variant = heading-lg/medium", variant: "heading-lg/medium" }),
                        (0, l.jsx)(eo.A, { content: "Variant = heading-lg/semibold", variant: "heading-lg/semibold" }),
                    ],
                });
            },
            controls: {
                content: { type: "text", label: "Content", defaultValue: "Hello, world!" },
                variant: {
                    type: "select",
                    label: "Variant",
                    defaultValue: "heading-sm/semibold",
                    options: [
                        { label: "heading-xs/medium", value: "heading-xs/medium" },
                        { label: "heading-xs/semibold", value: "heading-xs/semibold" },
                        { label: "heading-sm/medium", value: "heading-sm/medium" },
                        { label: "heading-sm/semibold", value: "heading-sm/semibold" },
                        { label: "heading-lg/medium", value: "heading-lg/medium" },
                        { label: "heading-lg/semibold", value: "heading-lg/semibold" },
                    ],
                },
            },
        },
        {
            name: "Stack",
            id: "layout-system-stack",
            component: function (e) {
                return (0, l.jsxs)(l.Fragment, {
                    children: [
                        (0, l.jsx)(o.E, {
                            variant: "body-lg/semibold",
                            children: "Stack component for Layout System.",
                        }),
                        (0, l.jsx)("div", {
                            style: { border: "1px dashed #ccc", padding: "16px" },
                            children: (0, l.jsxs)(ed.A, {
                                ...e,
                                children: [
                                    (0, l.jsx)(es, { color: "#5865F2", children: "Item 1" }),
                                    (0, l.jsx)(es, { color: "#57F287", children: "Item 2" }),
                                    (0, l.jsx)(es, { color: "#FEE75C", children: "Item 3" }),
                                ],
                            }),
                        }),
                        (0, l.jsx)("hr", {}),
                        (0, l.jsx)(o.E, { variant: "body-md/semibold", children: "Horizontal Stack" }),
                        (0, l.jsx)("div", {
                            style: { border: "1px dashed #ccc", padding: "16px" },
                            children: (0, l.jsxs)(ed.A, {
                                ...e,
                                direction: "horizontal",
                                children: [
                                    (0, l.jsx)(es, { color: "#5865F2", children: "Item 1" }),
                                    (0, l.jsx)(es, { color: "#57F287", children: "Item 2" }),
                                    (0, l.jsx)(es, { color: "#FEE75C", children: "Item 3" }),
                                ],
                            }),
                        }),
                        (0, l.jsx)(o.E, { variant: "body-md/semibold", children: "Vertical Stack" }),
                        (0, l.jsx)("div", {
                            style: { border: "1px dashed #ccc", padding: "16px" },
                            children: (0, l.jsxs)(ed.A, {
                                ...e,
                                direction: "vertical",
                                children: [
                                    (0, l.jsx)(es, { color: "#5865F2", children: "Item 1" }),
                                    (0, l.jsx)(es, { color: "#57F287", children: "Item 2" }),
                                    (0, l.jsx)(es, { color: "#FEE75C", children: "Item 3" }),
                                ],
                            }),
                        }),
                    ],
                });
            },
            controls: {
                direction: {
                    type: "select",
                    label: "Direction",
                    defaultValue: "vertical",
                    options: [
                        { label: "Horizontal", value: "horizontal" },
                        { label: "Vertical", value: "vertical" },
                    ],
                },
                align: {
                    type: "select",
                    label: "Align",
                    defaultValue: "start",
                    options: [
                        { label: "Start", value: "start" },
                        { label: "Center", value: "center" },
                        { label: "End", value: "end" },
                        { label: "Stretch", value: "stretch" },
                    ],
                },
                justify: {
                    type: "select",
                    label: "Justify",
                    defaultValue: "start",
                    options: [
                        { label: "Start", value: "start" },
                        { label: "Center", value: "center" },
                        { label: "End", value: "end" },
                        { label: "Space Between", value: "space-between" },
                        { label: "Space Around", value: "space-around" },
                    ],
                },
            },
        },
        {
            name: "Text",
            id: "layout-system-text",
            component: function (e) {
                return (0, l.jsxs)(l.Fragment, {
                    children: [
                        (0, l.jsx)(o.E, {
                            variant: "body-lg/semibold",
                            children: "Text component for Layout System content.",
                        }),
                        (0, l.jsx)(ei.A, { ...e }),
                        (0, l.jsx)("hr", {}),
                        (0, l.jsx)(ei.A, { content: "Variant = body-xs/normal", variant: "body-xs/normal" }),
                        (0, l.jsx)(ei.A, { content: "Variant = body-sm/normal", variant: "body-sm/normal" }),
                        (0, l.jsx)(ei.A, { content: "Variant = body-sm/medium", variant: "body-sm/medium" }),
                        (0, l.jsx)(ei.A, { content: "Variant = body-sm/semibold", variant: "body-sm/semibold" }),
                        (0, l.jsx)(ei.A, { content: "Variant = body-md/normal", variant: "body-md/normal" }),
                        (0, l.jsx)(ei.A, { content: "Variant = body-md/medium", variant: "body-md/medium" }),
                        (0, l.jsx)(ei.A, { content: "Variant = body-md/semibold", variant: "body-md/semibold" }),
                        (0, l.jsx)(ei.A, { content: "Variant = body-lg/normal", variant: "body-lg/normal" }),
                        (0, l.jsx)(ei.A, { content: "Variant = body-lg/medium", variant: "body-lg/medium" }),
                        (0, l.jsx)(ei.A, { content: "Variant = body-lg/semibold", variant: "body-lg/semibold" }),
                    ],
                });
            },
            controls: {
                content: { type: "text", label: "Content", defaultValue: "Hello, world!" },
                variant: {
                    type: "select",
                    label: "Variant",
                    defaultValue: "body-md/normal",
                    options: [
                        { label: "body-xs/normal", value: "body-xs/normal" },
                        { label: "body-sm/normal", value: "body-sm/normal" },
                        { label: "body-sm/medium", value: "body-sm/medium" },
                        { label: "body-sm/semibold", value: "body-sm/semibold" },
                        { label: "body-md/normal", value: "body-md/normal" },
                        { label: "body-md/medium", value: "body-md/medium" },
                        { label: "body-md/semibold", value: "body-md/semibold" },
                        { label: "body-lg/normal", value: "body-lg/normal" },
                        { label: "body-lg/medium", value: "body-lg/medium" },
                        { label: "body-lg/semibold", value: "body-lg/semibold" },
                    ],
                },
            },
        },
        {
            name: "Tooltip",
            id: "layout-system-tooltip",
            component: function (e) {
                return (0, l.jsx)(ec.A, {
                    ...e,
                    children: (0, l.jsx)("div", {
                        style: { width: 300, background: "pink", borderRadius: 8, padding: 12 },
                        children: (0, l.jsx)(o.E, { variant: "body-lg/semibold", children: "Hover me." }),
                    }),
                });
            },
            controls: {
                text: { type: "text", label: "Content", defaultValue: "Hello, world!" },
                position: {
                    type: "select",
                    label: "Position",
                    defaultValue: "top",
                    options: [
                        { label: "top", value: "top" },
                        { label: "left", value: "left" },
                        { label: "right", value: "right" },
                        { label: "bottom", value: "bottom" },
                    ],
                },
            },
        },
    ],
};
var eh = t(206845),
    eb = t(509753),
    em = t(857623);
let ex = {
        id: "dummy-show-of-skeletons",
        children: [
            {
                block: "ContainedHero",
                bannerSrc: {
                    src: "https://cdn.discordapp.com/assets/content/cd657aa88cb5c636a97dd3a5d68debfb009515cdc1c541296c1ac4e3ad5fc63e",
                },
                logoSrc: {
                    src: "https://cdn.discordapp.com/assets/content/272efe50874c7fc6e788078e6f8b5fdfc40a7de7358fe3672f1b5e3659047bda",
                },
                backgroundColor: "rgb(25, 32, 86)",
                children: [
                    {
                        block: "SubLayout",
                        tenantId: "dummy-tenant",
                        layoutId: "dummy-skeleton",
                        skeleton: [
                            {
                                block: "InteractiveHScroll",
                                children: [
                                    {
                                        block: "Skeleton",
                                        children: [{ block: "ShopProductCard", skuId: "1458472704079434020" }],
                                    },
                                    {
                                        block: "Skeleton",
                                        children: [{ block: "ShopProductCard", skuId: "1458472704167379109" }],
                                    },
                                    {
                                        block: "Skeleton",
                                        children: [{ block: "ShopProductCard", skuId: "1458472704192811088" }],
                                    },
                                    {
                                        block: "Skeleton",
                                        children: [{ block: "ShopProductCard", skuId: "1458472704222171347" }],
                                    },
                                    {
                                        block: "Skeleton",
                                        children: [{ block: "ShopProductCard", skuId: "1458472704272498709" }],
                                    },
                                    {
                                        block: "Skeleton",
                                        children: [{ block: "ShopProductCard", skuId: "1458472704306053202" }],
                                    },
                                    {
                                        block: "Skeleton",
                                        children: [{ block: "ShopProductCard", skuId: "1458472704087818312" }],
                                    },
                                    {
                                        block: "Skeleton",
                                        children: [{ block: "ShopProductCard", skuId: "1458472704096075816" }],
                                    },
                                ],
                            },
                        ],
                    },
                ],
            },
        ],
    },
    ep = {
        title: "Recursive",
        stories: [
            {
                name: "SkuList",
                id: "skulist",
                component: function (e) {
                    let { skuIds: a, sortPurchased: t, eagerLoad: n, showSkeleton: d } = e,
                        i = (0, eb.e)();
                    return (0, l.jsxs)("div", {
                        children: [
                            (0, l.jsx)(r.D, {
                                variant: "heading-lg/semibold",
                                children: "The SkuList component takes a list of skus and maps them into a block",
                            }),
                            (0, l.jsx)(o.E, {
                                variant: "body-md/semibold",
                                children:
                                    "Here, we have a list of 3 skuIds and we map over them, pushing them into ShopProductCards",
                            }),
                            (0, l.jsx)(o.E, {
                                variant: "body-md/semibold",
                                children:
                                    "This will be useful when wanting to get a dynamic list of sku ids from the server (like popular picks) and push them into a product grid",
                            }),
                            (0, l.jsx)("br", {}),
                            (0, l.jsx)(s.Ay, {
                                columns: 3,
                                children: (0, l.jsx)(em.A, {
                                    skuIds: a?.split(","),
                                    skuBlock: "ShopProductCard",
                                    sortPurchased: t,
                                    eagerLoad: n,
                                    showSkeleton: d,
                                    componentMap: i,
                                }),
                            }),
                            (0, l.jsx)("hr", {}),
                            (0, l.jsx)(o.E, { variant: "body-md/semibold", children: "Sample Skus:" }),
                            (0, l.jsxs)(S.B, {
                                direction: "horizontal",
                                children: [
                                    (0, l.jsx)(o.E, { variant: "body-sm/semibold", children: "Avatar Decoration" }),
                                    (0, l.jsx)(eh.A, {
                                        text: ea.intl.string(ea.t.OpuAlK),
                                        delay: 0,
                                        "aria-label": !1,
                                        copyValue: "1458472704192811088",
                                        children: (e) =>
                                            (0, l.jsx)(A.D, {
                                                ...e,
                                                style: { cursor: "pointer" },
                                                children: (0, l.jsx)(o.E, {
                                                    variant: "body-sm/normal",
                                                    children: "1458472704192811088",
                                                }),
                                            }),
                                    }),
                                ],
                            }),
                            (0, l.jsxs)(S.B, {
                                direction: "horizontal",
                                children: [
                                    (0, l.jsx)(o.E, { variant: "body-sm/semibold", children: "Profile Effect" }),
                                    (0, l.jsx)(eh.A, {
                                        text: ea.intl.string(ea.t.OpuAlK),
                                        delay: 0,
                                        "aria-label": !1,
                                        copyValue: "1458479739110166560",
                                        children: (e) =>
                                            (0, l.jsx)(A.D, {
                                                ...e,
                                                style: { cursor: "pointer" },
                                                children: (0, l.jsx)(o.E, {
                                                    variant: "body-sm/normal",
                                                    children: "1458479739110166560",
                                                }),
                                            }),
                                    }),
                                ],
                            }),
                            (0, l.jsxs)(S.B, {
                                direction: "horizontal",
                                children: [
                                    (0, l.jsx)(o.E, { variant: "body-sm/semibold", children: "Nameplate" }),
                                    (0, l.jsx)(eh.A, {
                                        text: ea.intl.string(ea.t.OpuAlK),
                                        delay: 0,
                                        "aria-label": !1,
                                        copyValue: "1458472704524156959",
                                        children: (e) =>
                                            (0, l.jsx)(A.D, {
                                                ...e,
                                                style: { cursor: "pointer" },
                                                children: (0, l.jsx)(o.E, {
                                                    variant: "body-sm/normal",
                                                    children: "1458472704524156959",
                                                }),
                                            }),
                                    }),
                                ],
                            }),
                        ],
                    });
                },
                controls: {
                    skuIds: {
                        label: "SKU Ids",
                        type: "text",
                        defaultValue: "1458472704192811088,1458479739110166560,1458472704524156959",
                    },
                    sortPurchased: { label: "Sort Purchased to Back", type: "boolean", defaultValue: !1 },
                    eagerLoad: { label: "Eager Load", type: "boolean", defaultValue: !1 },
                    showSkeleton: { label: "Show Skeleton", type: "boolean", defaultValue: !1 },
                },
            },
            {
                name: "SubLayout",
                id: "sub-layout-basic",
                component: function () {
                    return (0, l.jsxs)("div", {
                        children: [
                            (0, l.jsx)(r.D, {
                                variant: "heading-lg/semibold",
                                children: 'The SubLayout component accepts a layout id and "get or fetch"es the layout',
                            }),
                            (0, l.jsx)(o.E, {
                                variant: "body-md/semibold",
                                children:
                                    "When resolved, the layout trees are merged into one layout. This allows for the asynchronous resolution of layouts, for faster first paints",
                            }),
                            (0, l.jsx)(o.E, {
                                variant: "body-md/semibold",
                                children:
                                    "Here, the \"popular picks\" are actually a sub layout with the id 'dummy-popular-picks'",
                            }),
                            (0, l.jsx)("br", {}),
                            (0, l.jsx)("hr", {}),
                            (0, l.jsx)("br", {}),
                            (0, l.jsx)(X.Ay, { layout: $.uG }),
                        ],
                    });
                },
                controls: {},
            },
            {
                name: "SubLayout - Loading State",
                id: "sub-layout-skeleton",
                component: function () {
                    return (0, l.jsxs)("div", {
                        children: [
                            (0, l.jsx)(r.D, {
                                variant: "heading-lg/semibold",
                                children:
                                    'The SubLayout can take a "Skeleton" property which is just `children` to display if the layout is being fetched from the api',
                            }),
                            (0, l.jsx)(o.E, {
                                variant: "body-md/semibold",
                                children:
                                    "Here we use the `Skeleton` component to show the shop cards loading while the (dummy) Shop Cards SubLayout are resolving (it will never stop loading for demonstration purposes)",
                            }),
                            (0, l.jsx)("br", {}),
                            (0, l.jsx)("hr", {}),
                            (0, l.jsx)("br", {}),
                            (0, l.jsx)(X.Ay, { layout: ex }),
                        ],
                    });
                },
                controls: {},
            },
        ],
    };
var eg = t(575593),
    ej = t(674658),
    ef = t(88686),
    ey = t(780898),
    ev = t(118555),
    ek = t(486020);
let eA = function (e) {
    let { skuId: a, size: t = 128, animated: n = !1 } = e,
        { product: o } = (0, ej.q)(a, !0),
        r = o?.items[0];
    if (null == r) return null;
    if (r.type === eg.R.AVATAR_DECORATION) {
        let e = ek.Ay.getAvatarDecorationURL({ avatarDecoration: r, size: t, canAnimate: n });
        return null != e ? (0, l.jsx)("img", { src: e, alt: r.label }) : null;
    }
    if (r.type === eg.R.PROFILE_EFFECT) {
        let e = r.thumbnailPreviewSrc;
        return (0, l.jsx)("img", { src: e, alt: r.accessibilityLabel });
    }
    if (r.type === eg.R.NAMEPLATE) {
        let e = (0, ey.WK)(r);
        return (0, l.jsx)(ev.A, { nameplate: e, placement: ef.u.PREVIEW });
    }
    return null;
};
var eS = t(538235),
    eV = t(891167);
let eI = {
    collections: [
        {
            id: "layout-system",
            name: "Layout System",
            groups: [
                {
                    title: "Layout Builder",
                    stories: [
                        {
                            name: "Layout Builder",
                            id: "layout-builder",
                            component: () => {
                                let [e, a] = n.useState(JSON.stringify($.uG, null, 2)),
                                    [t, o] = n.useState(e);
                                return (
                                    n.useEffect(() => {
                                        try {
                                            (0, X.F2)(JSON.parse(e)) && o(e);
                                        } catch {}
                                    }, [e]),
                                    (0, l.jsxs)("div", {
                                        children: [
                                            (0, l.jsx)(Z, { value: e, onChange: (e) => a(e) }),
                                            (0, l.jsx)("hr", {}),
                                            (0, l.jsx)(X.Ay, { layout: JSON.parse(t) }),
                                        ],
                                    })
                                );
                            },
                            controls: {},
                        },
                        {
                            name: "Orb Home (sample)",
                            id: "orb-home",
                            component: function () {
                                let e = {
                                    id: "orb-home",
                                    children: [
                                        {
                                            block: "Section",
                                            children: [
                                                { block: "Section", verticalMargin: 256, children: [] },
                                                {
                                                    block: "Stack",
                                                    direction: "horizontal",
                                                    justify: "space-between",
                                                    children: [
                                                        {
                                                            block: "Stack",
                                                            direction: "vertical",
                                                            children: [
                                                                {
                                                                    block: "Heading",
                                                                    variant: "heading-xxl/semibold",
                                                                    content: "Introducing Discord Orbs",
                                                                },
                                                                {
                                                                    block: "Text",
                                                                    variant: "body-lg/normal",
                                                                    content:
                                                                        "Reward your play. Earn through Quests. Spend in the Shop",
                                                                },
                                                            ],
                                                        },
                                                        { block: "Button", href: "", ctaText: "Go to Quest Home" },
                                                    ],
                                                },
                                                { block: "Section", verticalMargin: 64, children: [] },
                                                {
                                                    block: "Section",
                                                    children: [
                                                        {
                                                            block: "Grid",
                                                            columns: 4,
                                                            children: [
                                                                {
                                                                    block: "SkuList",
                                                                    eagerLoad: !0,
                                                                    showSkeleton: !0,
                                                                    sortPurchased: !0,
                                                                    skuBlock: "ShopProductCard",
                                                                    skuIds: [
                                                                        "1333912750274904064",
                                                                        "1342211853484429445",
                                                                        "1427463138634109025",
                                                                        "1427463138634109026",
                                                                        "1427463138634109027",
                                                                        "1332505467980873728",
                                                                        "1427463138634109028",
                                                                        "1351351503339913256",
                                                                        "1427463138646954035",
                                                                        "1427463138646954036",
                                                                    ],
                                                                },
                                                            ],
                                                        },
                                                    ],
                                                },
                                                {
                                                    block: "Section",
                                                    children: [
                                                        {
                                                            block: "BackgroundImage",
                                                            backgroundImage: {
                                                                src: "https://cdn.discordapp.com/assets/content/1a68031e600ecb954fd6ea9d28ab0c0544457623f7a2c0f2b9137569c32800e8",
                                                            },
                                                            children: [
                                                                {
                                                                    block: "Grid",
                                                                    columns: 2,
                                                                    children: [
                                                                        {
                                                                            block: "Stack",
                                                                            direction: "vertical",
                                                                            children: [
                                                                                {
                                                                                    block: "Heading",
                                                                                    variant: "heading-xxl/semibold",
                                                                                    content:
                                                                                        "What can I get with orbs?",
                                                                                },
                                                                                {
                                                                                    block: "Text",
                                                                                    variant: "body-md/normal",
                                                                                    content:
                                                                                        "Spend Orbs on exclusives or grab your favorites from the shop",
                                                                                },
                                                                            ],
                                                                        },
                                                                    ],
                                                                },
                                                            ],
                                                        },
                                                    ],
                                                },
                                            ],
                                        },
                                    ],
                                };
                                return (0, l.jsxs)("div", {
                                    style: { position: "relative" },
                                    children: [
                                        (0, l.jsx)("div", {
                                            style: {
                                                position: "absolute",
                                                width: "100%",
                                                height: "100%",
                                                opacity: 0.4,
                                                top: -168,
                                                left: 0,
                                                right: 0,
                                                backgroundImage:
                                                    "url('https://cdn.discordapp.com/assets/content/8f774ab3b8482a9fd205e8b7285cc372448c4893d8fe9b50d37ddb70c922240d')",
                                                backgroundSize: "contain",
                                                backgroundRepeat: "no-repeat",
                                            },
                                        }),
                                        (0, l.jsx)(J.v3.Provider, {
                                            value: el,
                                            children: (0, l.jsx)("div", {
                                                style: { position: "relative" },
                                                children: (0, l.jsx)(X.Ay, { layout: e }),
                                            }),
                                        }),
                                    ],
                                });
                            },
                            controls: {},
                        },
                        {
                            name: "Themed Images",
                            id: "themed-images",
                            component: function (e) {
                                let { lightAsset: a, darkAsset: t } = e,
                                    n = {
                                        id: "themed-images",
                                        children: [
                                            {
                                                block: "BackgroundImage",
                                                backgroundImage: { src: { light: a, dark: t } },
                                                children: [
                                                    {
                                                        block: "Stack",
                                                        direction: "vertical",
                                                        children: [
                                                            {
                                                                block: "Heading",
                                                                variant: "heading-xl/semibold",
                                                                content: "Theme-aware images",
                                                            },
                                                            {
                                                                block: "Text",
                                                                variant: "body-md/normal",
                                                                content: "Switch your app theme to see this change",
                                                            },
                                                            {
                                                                block: "Text",
                                                                variant: "body-sm/normal",
                                                                content:
                                                                    "(Light shows multiple orbs, dark shows hands holding an orb)",
                                                            },
                                                        ],
                                                    },
                                                ],
                                            },
                                        ],
                                    };
                                return (0, l.jsx)(X.Ay, { layout: n });
                            },
                            controls: {
                                lightAsset: {
                                    label: "Light Asset URL",
                                    type: "text",
                                    defaultValue:
                                        "https://cdn.discordapp.com/assets/content/8f774ab3b8482a9fd205e8b7285cc372448c4893d8fe9b50d37ddb70c922240d",
                                },
                                darkAsset: {
                                    label: "Dark Asset URL",
                                    type: "text",
                                    defaultValue:
                                        "https://cdn.discordapp.com/assets/content/1a68031e600ecb954fd6ea9d28ab0c0544457623f7a2c0f2b9137569c32800e8",
                                },
                            },
                        },
                        {
                            name: "Layout System String",
                            id: "layout-system-string",
                            component: function (e) {
                                let { text: a } = e;
                                (0, ea.useSyncMessages)(et.c);
                                let t = (0, M.W)(a);
                                return (0, l.jsxs)("div", {
                                    children: [
                                        (0, l.jsxs)(o.E, {
                                            variant: "body-lg/semibold",
                                            children: [
                                                "Any registered string key can be used to reference client-side international strings",
                                                " ",
                                            ],
                                        }),
                                        (0, l.jsx)(o.E, {
                                            variant: "body-md/normal",
                                            children: "Strings are registered in `useLayoutSystemString.tsx`",
                                        }),
                                        (0, l.jsx)("br", {}),
                                        (0, l.jsx)("hr", {}),
                                        (0, l.jsx)("br", {}),
                                        (0, l.jsxs)(o.E, { variant: "body-md/semibold", children: ["Received: ", a] }),
                                        (0, l.jsxs)(o.E, { variant: "body-md/semibold", children: ["Resolved: ", t] }),
                                    ],
                                });
                            },
                            controls: {
                                text: { label: "Text", type: "text", defaultValue: "COLLECTIBLES_SHOP_THE_COLLECTION" },
                            },
                        },
                    ],
                },
                eu,
                R,
                {
                    title: "Content Wrappers",
                    stories: [
                        {
                            name: "NarrowContent",
                            id: "narrow-content",
                            component: function (e) {
                                let { padding: a } = e;
                                return (0, l.jsx)("div", {
                                    style: { background: "#5865f2", width: "100%" },
                                    children: (0, l.jsx)(O.A, {
                                        padding: a,
                                        children: (0, l.jsx)("div", {
                                            style: {
                                                background: "white",
                                                color: "#000",
                                                padding: 16,
                                                fontWeight: "bold",
                                            },
                                            children: "Content constrained to 1080px, centered",
                                        }),
                                    }),
                                });
                            },
                            controls: { padding: { label: "Padding", type: "number", defaultValue: 32, minValue: 0 } },
                        },
                        {
                            name: "FullBleedContent",
                            id: "full-bleed-content",
                            component: function (e) {
                                let { padding: a } = e;
                                return (0, l.jsx)("div", {
                                    style: { background: "#5865f2", width: "100%" },
                                    children: (0, l.jsx)(D.A, {
                                        padding: a,
                                        children: (0, l.jsx)("div", {
                                            style: {
                                                background: "white",
                                                color: "#000",
                                                padding: 16,
                                                fontWeight: "bold",
                                            },
                                            children: "Full-width content",
                                        }),
                                    }),
                                });
                            },
                            controls: { padding: { label: "Padding", type: "number", defaultValue: 0, minValue: 0 } },
                        },
                    ],
                },
                {
                    title: "Featured Blocks",
                    stories: [
                        {
                            name: "FeaturedChip",
                            id: "featured-chip",
                            component: function (e) {
                                let { backgroundImage: a, ...t } = e,
                                    n = { backgroundImage: { src: a }, ...t };
                                return (0, l.jsxs)("div", {
                                    children: [
                                        (0, l.jsx)(o.E, {
                                            variant: "body-lg/semibold",
                                            children:
                                                "Featured Chip will take up the full width of the parent, so it is best suited for LayoutSystemStack or Grid parents",
                                        }),
                                        (0, l.jsx)(i.A, { children: (0, l.jsx)(G.A, { ...n }) }),
                                        (0, l.jsxs)(i.A, {
                                            children: [
                                                (0, l.jsx)(o.E, { variant: "body-lg/semibold", children: "Grid (3):" }),
                                                (0, l.jsxs)(s.Ay, {
                                                    columns: 3,
                                                    children: [
                                                        (0, l.jsx)(G.A, { ...n }),
                                                        (0, l.jsx)(G.A, { ...n }),
                                                        (0, l.jsx)(G.A, { ...n }),
                                                        (0, l.jsx)(G.A, { ...n }),
                                                        (0, l.jsx)(G.A, { ...n }),
                                                        (0, l.jsx)(G.A, { ...n }),
                                                    ],
                                                }),
                                            ],
                                        }),
                                        (0, l.jsxs)(i.A, {
                                            children: [
                                                (0, l.jsx)(o.E, { variant: "body-lg/semibold", children: "Stack:" }),
                                                (0, l.jsxs)(d.Ym, {
                                                    direction: "horizontal",
                                                    children: [
                                                        (0, l.jsx)(G.A, { ...n }),
                                                        (0, l.jsx)(G.A, { ...n }),
                                                        (0, l.jsx)(G.A, { ...n }),
                                                        (0, l.jsx)(G.A, { ...n }),
                                                    ],
                                                }),
                                            ],
                                        }),
                                    ],
                                });
                            },
                            controls: {
                                backgroundImage: {
                                    label: "Background Image",
                                    type: "text",
                                    defaultValue:
                                        "https://cdn.discordapp.com/assets/content/cd657aa88cb5c636a97dd3a5d68debfb009515cdc1c541296c1ac4e3ad5fc63e",
                                },
                                ctaText: { label: "Background Image", type: "text", defaultValue: "Browse" },
                                href: { label: "href", type: "text", defaultValue: "/shop/things" },
                            },
                        },
                        {
                            name: "FeaturedCollection",
                            id: "featured-collection",
                            component: function (e) {
                                let {
                                        columns: a,
                                        backgroundImage: t,
                                        logoSrc: n,
                                        supplementalImage: r,
                                        ctaText: c,
                                        href: u,
                                    } = e,
                                    h = {
                                        backgroundImage: { src: t },
                                        logoSrc: { src: n },
                                        supplementalImage: { src: r },
                                        ctaText: c,
                                        href: u,
                                    };
                                return (0, l.jsxs)("div", {
                                    children: [
                                        (0, l.jsx)(o.E, {
                                            variant: "body-lg/semibold",
                                            children:
                                                "Featured Collection will take up the full width of the parent, so it is best suited for LayoutSystemStack or Grid parents",
                                        }),
                                        (0, l.jsx)(i.A, { children: (0, l.jsx)(b.A, { ...h }) }),
                                        (0, l.jsxs)(i.A, {
                                            children: [
                                                (0, l.jsxs)(o.E, {
                                                    variant: "body-lg/semibold",
                                                    children: ["Grid (", a, "):"],
                                                }),
                                                (0, l.jsxs)(s.Ay, {
                                                    columns: a,
                                                    children: [(0, l.jsx)(b.A, { ...h }), (0, l.jsx)(b.A, { ...h })],
                                                }),
                                            ],
                                        }),
                                        (0, l.jsxs)(i.A, {
                                            children: [
                                                (0, l.jsx)(o.E, { variant: "body-lg/semibold", children: "Stack:" }),
                                                (0, l.jsxs)(d.Ym, {
                                                    direction: "horizontal",
                                                    children: [
                                                        (0, l.jsx)(b.A, { ...h }),
                                                        (0, l.jsx)(b.A, { ...h }),
                                                        (0, l.jsx)(b.A, { ...h }),
                                                        (0, l.jsx)(b.A, { ...h }),
                                                    ],
                                                }),
                                            ],
                                        }),
                                    ],
                                });
                            },
                            controls: {
                                backgroundImage: {
                                    label: "Background Image",
                                    type: "text",
                                    defaultValue:
                                        "https://cdn.discordapp.com/assets/content/cd657aa88cb5c636a97dd3a5d68debfb009515cdc1c541296c1ac4e3ad5fc63e",
                                },
                                logoSrc: {
                                    label: "Logo Source",
                                    type: "text",
                                    defaultValue:
                                        "https://cdn.discordapp.com/assets/content/272efe50874c7fc6e788078e6f8b5fdfc40a7de7358fe3672f1b5e3659047bda",
                                },
                                supplementalImage: {
                                    label: "supplemental Image",
                                    type: "text",
                                    defaultValue:
                                        "https://cdn.discordapp.com/assets/content/c73a78420e788a01f10ae7106a1b858e78fffd11e0e2eee6ece0acf192bc3bf3.png",
                                },
                                ctaText: { label: "Background Image", type: "text", defaultValue: "Browse" },
                                href: { label: "href", type: "text", defaultValue: "/shop/things" },
                                columns: { label: "Columns", type: "number", defaultValue: 2 },
                            },
                        },
                        {
                            name: "FeaturedProduct",
                            id: "featured-product",
                            component: function (e) {
                                let { backgroundImage: a, ...t } = e,
                                    n = { backgroundImage: { src: a }, ...t };
                                return (0, l.jsxs)("div", {
                                    children: [
                                        (0, l.jsx)(o.E, { variant: "body-lg/semibold", children: "PLACEHOLDER" }),
                                        (0, l.jsx)(i.A, { children: (0, l.jsx)(z, { ...n }) }),
                                        (0, l.jsxs)(i.A, {
                                            children: [
                                                (0, l.jsx)(o.E, { variant: "body-lg/semibold", children: "Grid (3):" }),
                                                (0, l.jsxs)(s.Ay, {
                                                    columns: 3,
                                                    children: [
                                                        (0, l.jsx)(z, { ...n }),
                                                        (0, l.jsx)(z, { ...n }),
                                                        (0, l.jsx)(z, { ...n }),
                                                        (0, l.jsx)(z, { ...n }),
                                                        (0, l.jsx)(z, { ...n }),
                                                        (0, l.jsx)(z, { ...n }),
                                                    ],
                                                }),
                                            ],
                                        }),
                                        (0, l.jsxs)(i.A, {
                                            children: [
                                                (0, l.jsx)(o.E, { variant: "body-lg/semibold", children: "Stack:" }),
                                                (0, l.jsxs)(d.Ym, {
                                                    direction: "horizontal",
                                                    children: [
                                                        (0, l.jsx)(z, { ...n }),
                                                        (0, l.jsx)(z, { ...n }),
                                                        (0, l.jsx)(z, { ...n }),
                                                        (0, l.jsx)(z, { ...n }),
                                                    ],
                                                }),
                                            ],
                                        }),
                                    ],
                                });
                            },
                            controls: {
                                backgroundImage: {
                                    label: "Background Image",
                                    type: "text",
                                    defaultValue:
                                        "https://cdn.discordapp.com/assets/content/cd657aa88cb5c636a97dd3a5d68debfb009515cdc1c541296c1ac4e3ad5fc63e",
                                },
                                ctaText: { label: "Background Image", type: "text", defaultValue: "Browse" },
                                href: { label: "href", type: "text", defaultValue: "/shop/things" },
                                skuId: { label: "Sku Id", type: "text", defaultValue: "1458472704192811088" },
                            },
                        },
                    ],
                },
                _,
                ep,
                {
                    title: "Sku",
                    stories: [
                        {
                            name: "ShopProductCard",
                            id: "shopProduct-card",
                            component: function (e) {
                                let { skuId: a } = e;
                                return (0, l.jsx)("div", { children: (0, l.jsx)(F.A, { skuId: a }) });
                            },
                            controls: { skuId: { label: "SKU Id", type: "text", defaultValue: "1458472704192811088" } },
                        },
                        {
                            name: "SkuPreview",
                            id: "skupreview",
                            component: function (e) {
                                let { skuId: a } = e;
                                return (0, l.jsxs)("div", {
                                    children: [
                                        (0, l.jsx)(eA, { skuId: a }),
                                        (0, l.jsx)("hr", {}),
                                        (0, l.jsx)(o.E, { variant: "body-md/semibold", children: "Sample Skus:" }),
                                        (0, l.jsxs)(S.B, {
                                            direction: "horizontal",
                                            children: [
                                                (0, l.jsx)(o.E, {
                                                    variant: "body-sm/semibold",
                                                    children: "Avatar Decoration",
                                                }),
                                                (0, l.jsx)(eh.A, {
                                                    text: ea.intl.string(ea.t.OpuAlK),
                                                    delay: 0,
                                                    "aria-label": !1,
                                                    copyValue: "1458472704192811088",
                                                    children: (e) =>
                                                        (0, l.jsx)(A.D, {
                                                            ...e,
                                                            style: { cursor: "pointer" },
                                                            children: (0, l.jsx)(o.E, {
                                                                variant: "body-sm/normal",
                                                                children: "1458472704192811088",
                                                            }),
                                                        }),
                                                }),
                                            ],
                                        }),
                                        (0, l.jsxs)(S.B, {
                                            direction: "horizontal",
                                            children: [
                                                (0, l.jsx)(o.E, {
                                                    variant: "body-sm/semibold",
                                                    children: "Profile Effect",
                                                }),
                                                (0, l.jsx)(eh.A, {
                                                    text: ea.intl.string(ea.t.OpuAlK),
                                                    delay: 0,
                                                    "aria-label": !1,
                                                    copyValue: "1458479739110166560",
                                                    children: (e) =>
                                                        (0, l.jsx)(A.D, {
                                                            ...e,
                                                            style: { cursor: "pointer" },
                                                            children: (0, l.jsx)(o.E, {
                                                                variant: "body-sm/normal",
                                                                children: "1458479739110166560",
                                                            }),
                                                        }),
                                                }),
                                            ],
                                        }),
                                        (0, l.jsxs)(S.B, {
                                            direction: "horizontal",
                                            children: [
                                                (0, l.jsx)(o.E, { variant: "body-sm/semibold", children: "Nameplate" }),
                                                (0, l.jsx)(eh.A, {
                                                    text: ea.intl.string(ea.t.OpuAlK),
                                                    delay: 0,
                                                    "aria-label": !1,
                                                    copyValue: "1458472704524156959",
                                                    children: (e) =>
                                                        (0, l.jsx)(A.D, {
                                                            ...e,
                                                            style: { cursor: "pointer" },
                                                            children: (0, l.jsx)(o.E, {
                                                                variant: "body-sm/normal",
                                                                children: "1458472704524156959",
                                                            }),
                                                        }),
                                                }),
                                            ],
                                        }),
                                    ],
                                });
                            },
                            controls: { skuId: { label: "SKU Id", type: "text", defaultValue: "1458472704192811088" } },
                        },
                    ],
                },
                {
                    title: "Utilities",
                    stories: [
                        {
                            name: "The Any Block",
                            id: "any",
                            component: function () {
                                return (0, l.jsxs)("div", {
                                    children: [
                                        (0, l.jsx)(o.E, {
                                            variant: "body-md/semibold",
                                            children:
                                                "The Any component is used to allow injecting super-bespoke components into a layout without defining a new block type.",
                                        }),
                                        (0, l.jsx)(o.E, {
                                            variant: "body-md/semibold",
                                            children:
                                                "It's ONLY use is to be overriden by another block in `useComponentRegistry`",
                                        }),
                                        (0, l.jsx)(i.A, { children: (0, l.jsx)(eS.A, {}) }),
                                    ],
                                });
                            },
                            controls: {},
                        },
                        {
                            name: "Image",
                            id: "layout-system-image",
                            component: function (e) {
                                let { imageSrc: a, videoSrc: t } = e;
                                return (0, l.jsxs)("div", {
                                    children: [
                                        (0, l.jsxs)(i.A, {
                                            children: [
                                                (0, l.jsx)(o.E, {
                                                    variant: "body-lg/semibold",
                                                    children: "Static image",
                                                }),
                                                (0, l.jsx)("div", {
                                                    style: { height: 200 },
                                                    children: (0, l.jsx)(eV.A, { src: { src: a } }),
                                                }),
                                            ],
                                        }),
                                        (0, l.jsxs)(i.A, {
                                            children: [
                                                (0, l.jsx)(o.E, {
                                                    variant: "body-lg/semibold",
                                                    children: "Video asset",
                                                }),
                                                (0, l.jsx)("div", {
                                                    style: { height: 200 },
                                                    children: (0, l.jsx)(eV.A, { src: { src: t } }),
                                                }),
                                            ],
                                        }),
                                    ],
                                });
                            },
                            controls: {
                                imageSrc: {
                                    label: "Image URL",
                                    type: "text",
                                    defaultValue:
                                        "https://cdn.discordapp.com/assets/content/1a68031e600ecb954fd6ea9d28ab0c0544457623f7a2c0f2b9137569c32800e8",
                                },
                                videoSrc: {
                                    label: "Video URL",
                                    type: "text",
                                    defaultValue:
                                        "https://cdn.discordapp.com/assets/content/5029a9a78bdc28cef510f1bfdac9addb8b88664ecd81902baccba38d3e1104b0",
                                },
                            },
                        },
                    ],
                },
            ],
        },
    ],
};
