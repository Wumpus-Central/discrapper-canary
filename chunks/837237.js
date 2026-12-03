var s = n(456032),
    e = n(474731);
n.d(
    c,
    {},
    {
        t: ({ variant: a = "neutral", children: c, className: n, ariaLive: r = "polite" }) =>
            (0, s.v)("div", {
                role: "status",
                "aria-live": r,
                class: (0, e.n)("IncodeSnackbar", `IncodeSnackbar--${a}`, n),
                children: (0, s.v)("span", { class: "IncodeSnackbarContent", children: c }),
            }),
    },
);
